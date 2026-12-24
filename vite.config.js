import { defineConfig, loadEnv } from 'vite'
import process from 'node:process'
import react from '@vitejs/plugin-react'
import contactHandler from './api/contact.js'

function localContactApi() {
  return {
    name: 'local-contact-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        const response = {
          setHeader: (name, value) => { res.setHeader(name, value); return response },
          status: code => { res.statusCode = code; return response },
          json: value => {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(value))
          },
        }
        if (req.method === 'POST') {
          let body = ''
          for await (const chunk of req) {
            body += chunk
            if (body.length > 12000) {
              res.writeHead(413).end()
              return
            }
          }
          req.body = body
        }
        try {
          await contactHandler(req, response)
        } catch {
          if (!res.writableEnded) response.status(500).json({ error: 'Contact service unavailable.' })
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Vite exposes only VITE_ keys to the browser. These private values stay in Node.
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['RECAPTCHA_SECRET_KEY', 'DISCORD_WEBHOOK_URL']) {
    if (env[key]) process.env[key] = env[key]
  }
  return {
  plugins: [react(), localContactApi()],
  server: {
    historyApiFallback: true,
  },
  build: {
    // For static hosts, fallback to index.html for SPA routing
    rollupOptions: {
      output: {
        // No special config needed for most static hosts, but see below for Netlify/Vercel
      }
    }
  }
}})
