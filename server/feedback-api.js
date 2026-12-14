import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto'

const sessionSeconds = 8 * 60 * 60
const pageSize = 30
const maxBodyBytes = 12_288
const feedbackTypes = ['question-error', 'missing-answer', 'other']
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export class ServiceConfigurationError extends Error {
  constructor(message, details) {
    super(message)
    this.details = details
  }
}

function json(data, status = 200, headers = {}) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  })
}

function checkOrigin(request) {
  const origin = request.headers.get('origin')
  if ((origin && origin !== new URL(request.url).origin) || request.headers.get('sec-fetch-site') === 'cross-site') {
    throw new HttpError(403, 'Open the game directly and try again.')
  }
}

async function readJson(request) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new HttpError(415, 'Send a JSON request.')
  }
  if (!request.body) throw new HttpError(400, 'The request is empty.')

  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let bytes = 0
  let text = ''
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    bytes += value.byteLength
    if (bytes > maxBodyBytes) {
      void reader.cancel().catch(() => {})
      throw new HttpError(413, 'The request is too large.')
    }
    text += decoder.decode(value, { stream: true })
  }
  try {
    const data = JSON.parse(text + decoder.decode())
    if (data && typeof data === 'object' && !Array.isArray(data)) return data
  } catch {
    // Report invalid JSON with the same message as other unsupported bodies.
  }
  throw new HttpError(400, 'The request is invalid.')
}

function hash(value) {
  return createHash('sha256').update(value).digest()
}

async function limit(store, client, action, max, seconds) {
  const key = `${action}:${hash(client).toString('hex')}`
  if (await store.countRequest(key, seconds) > max) {
    throw new HttpError(429, 'Too many attempts. Please try again in a few minutes.')
  }
}

async function handle(action) {
  try {
    return await action()
  } catch (error) {
    if (error instanceof HttpError) return json({ error: error.message }, error.status)
    if (error instanceof ServiceConfigurationError) {
      console.error('FIRST-ILLION configuration:', error.details)
      return json({ error: error.message }, 503)
    }
    console.error('FIRST-ILLION admin or feedback service unavailable', error.name)
    return json({ error: 'The service is temporarily unavailable. Please try again later.' }, 503)
  }
}

export function createAdminApi({ env, getStore, secure, getClient }) {
  const cookieName = secure ? '__Host-first-illion-admin' : 'first-illion-admin'
  function cookie(value, maxAge) {
    return `${cookieName}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure ? '; Secure' : ''}`
  }

  return (request) => handle(async () => {
    const { ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: secret } = env
    if (!password || !secret || secret.length < 32) {
      throw new ServiceConfigurationError(
        'Admin sign-in is not configured for this deployment.',
        'Set ADMIN_PASSWORD and an ADMIN_SESSION_SECRET of at least 32 characters.',
      )
    }
    const sign = (value) => createHmac('sha256', secret).update(hash(password)).update(value).digest('base64url')
    const expired = () => json({ error: 'Sign in to continue.' }, 401)
    const url = new URL(request.url)
    const token = request.headers.get('cookie')?.match(new RegExp(`(?:^|; *)${cookieName}=([^;]+)`))?.[1]
    const [expires, nonce, signature] = token?.split('.') ?? []
    const authenticated = /^\d{10,}$/.test(expires) && uuid.test(nonce)
      && /^[-\w]{43}$/.test(signature) && Number(expires) > Date.now()
      && timingSafeEqual(Buffer.from(signature), Buffer.from(sign(`${expires}.${nonce}`)))

    if (request.method === 'GET') {
      if (url.searchParams.get('view') !== 'feedback') return json({ authenticated })
      if (!authenticated) return expired()
      const offset = Number(url.searchParams.get('offset') ?? 0)
      if (!Number.isSafeInteger(offset) || offset < 0) throw new HttpError(400, 'The inbox page is invalid.')
      return json(await getStore().list(offset, pageSize))
    }

    checkOrigin(request)
    if (request.method === 'POST') {
      const { password: entered } = await readJson(request)
      await limit(getStore(), getClient(request), 'login', 8, 15 * 60)
      if (typeof entered !== 'string' || !timingSafeEqual(hash(entered), hash(password))) {
        return json({ error: 'Incorrect password.' }, 401)
      }
      const value = `${Date.now() + sessionSeconds * 1000}.${randomUUID()}`
      return json({ authenticated: true }, 200, { 'Set-Cookie': cookie(`${value}.${sign(value)}`, sessionSeconds) })
    }
    if (request.method === 'DELETE') {
      return json({ authenticated: false }, 200, { 'Set-Cookie': cookie('', 0) })
    }
    if (request.method === 'PATCH') {
      if (!authenticated) return expired()
      const { id } = await readJson(request)
      if (typeof id !== 'string' || !uuid.test(id)) throw new HttpError(400, 'The report ID is invalid.')
      const read = await getStore().markSeen(id, Date.now())
      if (!read) throw new HttpError(404, 'The report could not be found.')
      return json(read)
    }
    return json({ error: 'Method not allowed.' }, 405, { Allow: 'GET, POST, PATCH, DELETE' })
  })
}

export function createFeedbackApi({ getStore, getClient }) {
  return (request) => handle(async () => {
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' })
    checkOrigin(request)
    const { type, message, build, promptId, submissionId } = await readJson(request)
    if (!feedbackTypes.includes(type)) throw new HttpError(400, 'Choose a feedback type.')
    if (typeof message !== 'string' || !message.trim() || message.length > 1500) {
      throw new HttpError(400, 'Enter a message of up to 1,500 characters.')
    }
    if ((build !== undefined && (typeof build !== 'string' || !/^\d{3,10}$/.test(build)))
      || (promptId !== undefined && (!build || typeof promptId !== 'string' || !/^answer-bank-\d{1,8}$/.test(promptId)))) {
      throw new HttpError(400, 'The question reference is invalid.')
    }
    if (submissionId !== undefined && (typeof submissionId !== 'string' || !uuid.test(submissionId))) {
      throw new HttpError(400, 'The feedback ID is invalid.')
    }

    const store = getStore()
    await limit(store, getClient(request), 'feedback', 10, 10 * 60)
    await store.add({ id: submissionId ?? randomUUID(), type, message: message.trim(), build, promptId, createdAt: Date.now() })
    return json({ received: true }, 201)
  })
}
