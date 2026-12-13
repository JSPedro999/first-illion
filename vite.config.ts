import { defineConfig, loadEnv, type HtmlTagDescriptor } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { localFeedback } from './server/local-feedback.js'

function shareMetadata(value: string | undefined): HtmlTagDescriptor[] {
  if (!value?.trim()) return []
  const url = URL.parse(value.trim())
  if (!url || !['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('Set VITE_SITE_URL to the site’s full HTTP or HTTPS address without a query or fragment.')
  }
  url.pathname = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`

  const card = new URL('share-card.png', url).href
  const imageAlt = 'FIRST-ILLION, The Daily Build, above a pixel-art REBUILT arena with robot 9016.'
  return [
    { tag: 'link', attrs: { rel: 'canonical', href: url.href } },
    { tag: 'meta', attrs: { property: 'og:url', content: url.href } },
    { tag: 'meta', attrs: { property: 'og:image', content: card } },
    { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/png' } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: imageAlt } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: card } },
    { tag: 'meta', attrs: { name: 'twitter:image:alt', content: imageAlt } },
  ]
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  const start = env.VITE_FIRST_BUILD_DATE?.trim()
  if (start) {
    const time = Date.parse(`${start}T00:00:00Z`)
    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== start) {
      throw new Error('Set VITE_FIRST_BUILD_DATE to a valid date in YYYY-MM-DD format.')
    }
  }

  const tags = shareMetadata(env.VITE_SITE_URL)
  return {
    base: './',
    build: { rolldownOptions: { input: ['index.html', 'admin/index.html'] } },
    plugins: [
      react(),
      tailwindcss(),
      localFeedback(loadEnv(mode, '.', ['ADMIN_PASSWORD', 'ADMIN_SESSION_SECRET'])),
      { name: 'first-illion-share', transformIndexHtml: (_, context) => context.path === '/index.html' ? tags : [] },
    ],
  }
})
