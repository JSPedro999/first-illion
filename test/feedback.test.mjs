import { strict as assert } from 'node:assert'
import { randomUUID } from 'node:crypto'
import { existsSync, mkdtempSync, rmdirSync, unlinkSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { createAdminApi, createFeedbackApi } from '../server/feedback-api.js'
import { localFeedback } from '../server/local-feedback.js'
import { redisFeedbackStore } from '../server/redis-feedback.js'

const env = {
  ADMIN_PASSWORD: 'a password for automated tests',
  ADMIN_SESSION_SECRET: 'a separate secret for automated tests',
}

async function start(directory) {
  let middleware
  const server = createServer((request, response) => middleware(request, response, () => {
    response.writeHead(404).end()
  }))
  localFeedback(env, directory).configureServer({
    httpServer: server,
    middlewares: { use: (handler) => { middleware = handler } },
  })
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })
  const origin = `http://127.0.0.1:${server.address().port}`
  return {
    origin,
    request(path, { method = 'GET', data, cookie, headers = {} } = {}) {
      return fetch(`${origin}${path}`, {
        method,
        redirect: 'manual',
        headers: {
          ...(cookie && { Cookie: cookie }),
          ...(data && { 'Content-Type': 'application/json', Origin: origin }),
          ...headers,
        },
        body: data && JSON.stringify(data),
      })
    },
    close: () => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())),
  }
}

function testDirectory(t) {
  const directory = mkdtempSync(join(tmpdir(), 'first-illion-feedback-'))
  t.after(() => {
    const database = join(directory, 'feedback.sqlite')
    if (existsSync(database)) unlinkSync(database)
    rmdirSync(directory)
  })
  return directory
}

test('anonymous player feedback is private and read status survives a restart', async (t) => {
  const directory = testDirectory(t)
  const inbox = '/api/admin?view=feedback'
  let cookie
  let reportId
  let firstSeen
  const server = await start(directory)
  try {
    const redirect = await server.request('/admin')
    assert.equal(redirect.status, 308)
    assert.equal(redirect.headers.get('location'), '/admin/')
    const session = await server.request('/api/admin')
    assert.deepEqual(await session.json(), { authenticated: false })
    assert.equal((await server.request(inbox)).status, 401)
    assert.equal((await server.request('/api/admin', { method: 'POST', data: { password: 'wrong' } })).status, 401)

    const report = { type: 'missing-answer', message: 'Please add an accepted spelling.', build: '002', promptId: 'answer-bank-9', submissionId: randomUUID() }
    const rejected = await server.request('/api/feedback', { method: 'POST', data: report, headers: { Origin: 'https://example.com' } })
    assert.equal(rejected.status, 403)
    assert.equal((await server.request('/api/feedback', { method: 'POST', data: { ...report, message: ' ' } })).status, 400)
    assert.equal((await server.request('/api/feedback', { method: 'POST', data: report })).status, 201)
    assert.equal((await server.request('/api/feedback', { method: 'POST', data: report })).status, 201)
    assert.equal((await server.request('/api/feedback')).status, 405)

    const login = await server.request('/api/admin', { method: 'POST', data: { password: env.ADMIN_PASSWORD } })
    assert.equal(login.status, 200)
    const setCookie = login.headers.get('set-cookie')
    assert.match(setCookie, /HttpOnly; SameSite=Strict/)
    cookie = setCookie.split(';')[0]
    assert.equal((await server.request(inbox, { cookie: `${cookie}x` })).status, 401)

    const response = await server.request(inbox, { cookie })
    assert.equal(response.headers.get('cache-control'), 'no-store')
    const { reports, unread } = await response.json()
    assert.equal(unread, 1)
    assert.equal(reports.length, 1)
    assert.equal(reports[0].message, report.message)
    assert.equal(reports[0].promptId, report.promptId)
    assert.equal(reports[0].seenAt, null)
    reportId = reports[0].id
    const mark = { method: 'PATCH', data: { id: reportId } }
    assert.equal((await server.request('/api/admin', mark)).status, 401)
    const result = await server.request('/api/admin', { ...mark, cookie })
    assert.equal(result.status, 200)
    const { seenAt, unread: after } = await result.json()
    firstSeen = seenAt
    assert.ok(firstSeen > 0)
    assert.equal(after, 0)
    const again = await server.request('/api/admin', { ...mark, cookie })
    assert.equal((await again.json()).seenAt, firstSeen)
  } finally {
    await server.close()
  }

  const restarted = await start(directory)
  try {
    const response = await restarted.request(inbox, { cookie })
    assert.equal(response.status, 200)
    const { reports, total, unread } = await response.json()
    assert.equal(total, 1)
    assert.equal(unread, 0)
    assert.equal(reports[0].id, reportId)
    assert.equal(reports[0].seenAt, firstSeen)
    const logout = await restarted.request('/api/admin', { method: 'DELETE', cookie })
    assert.match(logout.headers.get('set-cookie'), /Max-Age=0/)
  } finally {
    await restarted.close()
  }
})

test('admin sign-in limits repeated attempts', async (t) => {
  const directory = testDirectory(t)
  const server = await start(directory)
  try {
    for (let attempt = 0; attempt < 8; attempt++) {
      const response = await server.request('/api/admin', { method: 'POST', data: { password: 'wrong' } })
      assert.equal(response.status, 401)
    }
    const blocked = await server.request('/api/admin', { method: 'POST', data: { password: env.ADMIN_PASSWORD } })
    assert.equal(blocked.status, 429)
  } finally {
    await server.close()
  }
})

test('production sign-in and feedback accept Vercel Marketplace Redis settings', async (t) => {
  const url = 'https://marketplace-redis.example'
  const token = 'marketplace-write-token'
  const commands = []
  t.mock.method(globalThis, 'fetch', async (address, options) => {
    assert.equal(address, url)
    assert.equal(options.headers.Authorization, `Bearer ${token}`)
    const command = JSON.parse(options.body)
    commands.push(command)
    return Response.json({ result: 1 })
  })
  const options = {
    env,
    secure: true,
    getClient: () => 'test-client',
    getStore: () => redisFeedbackStore({
      KV_REST_API_URL: url,
      KV_REST_API_TOKEN: token,
      UPSTASH_REDIS_REST_URL: 'https://incomplete-manual-setting.example',
    }),
  }
  const origin = 'https://game.example'
  const post = (path, data) => new Request(origin + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin },
    body: JSON.stringify(data),
  })
  const login = await createAdminApi(options)(post('/api/admin', { password: env.ADMIN_PASSWORD }))
  assert.equal(login.status, 200)
  assert.match(login.headers.get('set-cookie'), /^__Host-first-illion-admin=.*; Secure$/)
  const submit = await createFeedbackApi(options)(post('/api/feedback', { type: 'other', message: 'Test report' }))
  assert.equal(submit.status, 201)
  assert.equal(commands.length, 3)
  assert.equal(JSON.parse(commands[2].at(-2)).message, 'Test report')
})

test('production reports unconfigured admin and feedback services separately', async (t) => {
  const log = t.mock.method(console, 'error', () => {})
  const options = { env: {}, getClient: () => 'test-client', getStore: () => redisFeedbackStore({}) }
  const admin = await createAdminApi(options)(new Request('https://game.example/api/admin'))
  assert.equal(admin.status, 503)
  assert.match((await admin.json()).error, /Admin sign-in/)
  const feedback = await createFeedbackApi(options)(new Request('https://game.example/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'other', message: 'Test report' }),
  }))
  assert.equal(feedback.status, 503)
  assert.match((await feedback.json()).error, /Feedback storage/)
  assert.equal(log.mock.callCount(), 2)
})
