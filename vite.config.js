import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'

// Vite is a frontend preview, never a path to sending real mail with local secrets.
function localApiNotice() {
  const middleware = (server) => {
    server.middlewares.use('/api/contact', (_req, res) => {
      res.statusCode = 503
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: false, error: 'Contact delivery is unavailable in the local preview.' }))
    })
    server.middlewares.use('/api/health', (_req, res) => {
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: true, mode: 'local-preview' }))
    })
  }
  return { name: 'local-api-notice', configureServer: middleware, configurePreviewServer: middleware }
}

export default defineConfig({
  plugins: [solid({ ssr: true }), localApiNotice()],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
})
