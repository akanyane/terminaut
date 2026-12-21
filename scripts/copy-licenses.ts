// Copia os avisos de licença das dependências que vão para o navegador para
// public/licenses/, onde a página "Licenças e créditos" aponta. Em .txt, para o
// navegador mostrar em vez de baixar.
import { copyFile, mkdir } from 'node:fs/promises'

const FILES: [string, string][] = [
  ['node_modules/unkernel/LICENSE-MIT', 'unkernel-sdk-MIT.txt'],
  ['node_modules/unkernel/LICENSE', 'unkernel-kernel-GPL-2.0.txt'],
  ['node_modules/unkernel/THIRD-PARTY.md', 'unkernel-THIRD-PARTY.txt'],
  ['node_modules/@xterm/xterm/LICENSE', 'xterm-MIT.txt'],
  ['node_modules/@xterm/addon-fit/LICENSE', 'xterm-addon-fit-MIT.txt'],
  ['node_modules/react/LICENSE', 'react-MIT.txt'],
  ['LICENSE', 'terminauta-MIT.txt'],
  ['LICENSE-CONTENT.md', 'terminauta-lessons-CC-BY-SA-4.0.txt'],
]

await mkdir('public/licenses', { recursive: true })
await Promise.all(FILES.map(([from, to]) => copyFile(from, `public/licenses/${to}`)))
console.log(`Licenças copiadas para public/licenses/ (${FILES.length} arquivos)`)
