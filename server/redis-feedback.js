import { ServiceConfigurationError } from './feedback-api.js'

const reports = 'first-illion:feedback:reports'
const order = 'first-illion:feedback:order'
const seen = 'first-illion:feedback:seen'

const addReport = `
  if redis.call('HSETNX', KEYS[1], ARGV[1], ARGV[2]) == 1 then
    redis.call('ZADD', KEYS[2], ARGV[3], ARGV[1])
  end
  return 1
`

const listReports = `
  local ids = redis.call('ZREVRANGE', KEYS[2], ARGV[1], ARGV[2])
  local result = { redis.call('ZCARD', KEYS[2]), redis.call('HLEN', KEYS[3]) }
  for _, id in ipairs(ids) do
    table.insert(result, { redis.call('HGET', KEYS[1], id), redis.call('HGET', KEYS[3], id) or '0' })
  end
  return result
`

const seeReport = `
  if redis.call('HEXISTS', KEYS[1], ARGV[1]) == 0 then return 0 end
  redis.call('HSETNX', KEYS[2], ARGV[1], ARGV[2])
  return { redis.call('HGET', KEYS[2], ARGV[1]), redis.call('ZCARD', KEYS[3]) - redis.call('HLEN', KEYS[2]) }
`

const countRequest = `
  local count = redis.call('INCR', KEYS[1])
  if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
  return count
`

export function redisFeedbackStore(env) {
  const directUrl = env.UPSTASH_REDIS_REST_URL?.trim()
  const directToken = env.UPSTASH_REDIS_REST_TOKEN?.trim()
  const url = directUrl && directToken ? directUrl : env.KV_REST_API_URL?.trim()
  const token = directUrl && directToken ? directToken : env.KV_REST_API_TOKEN?.trim()
  if (!url || !token) {
    throw new ServiceConfigurationError(
      'Feedback storage is not configured for this deployment.',
      'Connect Upstash Redis to this Vercel environment or set the Upstash REST URL and read/write token.',
    )
  }

  async function evaluate(script, keys, ...args) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', script, keys.length, ...keys, ...args]),
      signal: AbortSignal.timeout(7000),
    })
    if (!response.ok) throw new Error('Feedback storage request failed.')
    const { result, error } = await response.json()
    if (error) throw new Error('Feedback storage command failed.')
    return result
  }

  return {
    add: (report) => evaluate(addReport, [reports, order], report.id, JSON.stringify(report), report.createdAt),
    async list(offset, size) {
      const [total, seenCount, ...rows] = await evaluate(listReports, [reports, order, seen], offset, offset + size - 1)
      return {
        reports: rows.map(([report, seenAt]) => ({ ...JSON.parse(report), seenAt: Number(seenAt) || null })),
        total,
        unread: total - seenCount,
      }
    },
    async markSeen(id, now) {
      const result = await evaluate(seeReport, [reports, seen, order], id, now)
      if (result) return { seenAt: Number(result[0]), unread: result[1] }
    },
    countRequest: (key, seconds) => evaluate(countRequest, [`first-illion:rate:${key}`], seconds),
  }
}

export const vercelFeedbackOptions = {
  env: process.env,
  secure: true,
  getStore: () => redisFeedbackStore(process.env),
  getClient: (request) => request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() || 'unknown',
}
