import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { createAdminApi, createFeedbackApi } from './feedback-api.js'

const require = createRequire(import.meta.url)

export function localFeedback(env, directory = join(process.cwd(), '.first-illion')) {
  let database
  let rates = new Map()
  let nextCleanup = 0
  const store = {
    add(report) {
      database.prepare('INSERT INTO reports (id, created_at, report) VALUES (?, ?, ?) ON CONFLICT(id) DO NOTHING')
        .run(report.id, report.createdAt, JSON.stringify(report))
    },
    list(offset, size) {
      const { total, unread } = database.prepare('SELECT count(*) AS total, count(*) - count(seen_at) AS unread FROM reports').get()
      const rows = database.prepare('SELECT report, seen_at FROM reports ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?').all(size, offset)
      return { reports: rows.map(({ report, seen_at }) => ({ ...JSON.parse(report), seenAt: seen_at })), total, unread }
    },
    markSeen(id, now) {
      const result = database.prepare('UPDATE reports SET seen_at = coalesce(seen_at, ?) WHERE id = ?')
        .run(now, id)
      if (!result.changes) return
      return database.prepare(`
        SELECT seen_at AS seenAt, (SELECT count(*) FROM reports WHERE seen_at IS NULL) AS unread
        FROM reports WHERE id = ?
      `).get(id)
    },
    countRequest(key, seconds) {
      const now = Date.now()
      if (now >= nextCleanup) {
        for (const [entry, rate] of rates) if (rate.expires <= now) rates.delete(entry)
        nextCleanup = now + 60_000
      }
      let rate = rates.get(key)
      if (!rate || rate.expires <= now) {
        rate = { count: 0, expires: now + seconds * 1000 }
        rates.set(key, rate)
      }
      return ++rate.count
    },
  }

  function getStore() {
    if (!database) {
      const { DatabaseSync } = require('node:sqlite')
      mkdirSync(directory, { recursive: true })
      database = new DatabaseSync(join(directory, 'feedback.sqlite'))
      database.exec(`
        PRAGMA busy_timeout = 3000;
        CREATE TABLE IF NOT EXISTS reports (
          id TEXT PRIMARY KEY, created_at INTEGER NOT NULL, report TEXT NOT NULL, seen_at INTEGER
        );
        CREATE INDEX IF NOT EXISTS reports_by_date ON reports(created_at DESC, id DESC);
      `)
    }
    return store
  }

  function configure(server) {
    const clients = new WeakMap()
    const options = { env, getStore, secure: false, getClient: (request) => clients.get(request) ?? 'local' }
    const routes = new Map([['/api/admin', createAdminApi(options)], ['/api/feedback', createFeedbackApi(options)]])
    server.middlewares.use(async (incoming, outgoing, next) => {
      try {
        const protocol = incoming.socket.encrypted ? 'https' : 'http'
        const url = new URL(incoming.url, `${protocol}://${incoming.headers.host}`)
        if (url.pathname === '/admin') {
          outgoing.writeHead(308, { Location: `/admin/${url.search}` })
          return outgoing.end()
        }
        const route = routes.get(url.pathname)
        if (!route) return next()
        const hasBody = incoming.method !== 'GET' && incoming.method !== 'HEAD'
        const request = new Request(url, {
          method: incoming.method,
          headers: incoming.headers,
          ...(hasBody ? { body: Readable.toWeb(incoming), duplex: 'half' } : {}),
        })
        clients.set(request, incoming.socket.remoteAddress)
        const response = await route(request)
        outgoing.writeHead(response.status, Object.fromEntries(response.headers))
        outgoing.end(Buffer.from(await response.arrayBuffer()))
      } catch (error) {
        next(error)
      }
    })
    server.httpServer?.once('close', () => {
      database?.close()
      database = undefined
      rates = new Map()
    })
  }

  return { name: 'first-illion-local-feedback', configureServer: configure, configurePreviewServer: configure }
}
