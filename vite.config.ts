import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The kernel uses SharedArrayBuffer (several CPUs in Web Workers), which browsers
// only allow on "cross-origin isolated" pages. In production, the host must send
// these same two headers.
const isolation = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}

export default defineConfig({
  plugins: [react()],
  server: { headers: isolation },
  preview: { headers: isolation },
})
