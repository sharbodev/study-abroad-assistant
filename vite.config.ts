import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Serves api/ai.ts during `npm run dev`, the way Vercel does in production. */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      process.env.GEMINI_API_KEY ??= loadEnv(server.config.mode, process.cwd(), 'GEMINI_').GEMINI_API_KEY
      server.middlewares.use('/api/ai', async (req, res) => {
        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk)
        let response = Response.json({ error: 'Method not allowed' }, { status: 405 })
        if (req.method === 'POST') {
          const { POST } = await server.ssrLoadModule('/api/ai.ts')
          response = await POST(new Request(`http://${req.headers.host}/api/ai`, {
            method: 'POST',
            headers: { host: req.headers.host ?? '', ...(req.headers.origin && { origin: req.headers.origin }) },
            body: Buffer.concat(chunks),
          }))
        }
        res.writeHead(response.status, { 'Content-Type': 'application/json' }).end(await response.text())
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
})
