import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// O kernel usa SharedArrayBuffer (várias CPUs em Web Workers), que o navegador
// só libera em páginas "cross-origin isolated". Em produção, o host precisa
// mandar estes mesmos dois cabeçalhos.
const isolation = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}

export default defineConfig({
  plugins: [react()],
  server: { headers: isolation },
  preview: { headers: isolation },
})
