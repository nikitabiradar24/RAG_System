import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), '')
  const proxy = {}

  for (const [route, value] of [
    ['/api/local/upload', env.N8N_UPLOAD_WEBHOOK],
    ['/api/local/chat', env.N8N_CHAT_WEBHOOK],
  ]) {
    if (!value) continue
    const endpoint = new URL(value)
    proxy[route] = {
      target: endpoint.origin,
      changeOrigin: true,
      rewrite: () => endpoint.pathname + endpoint.search,
    }
  }

  return {
    plugins: [react()],
    server: { proxy },
  }
})
