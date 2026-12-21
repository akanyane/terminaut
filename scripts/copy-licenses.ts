// Copies the license notices of the dependencies shipped to the browser into
// public/licenses/, where the "Licenses and credits" dialog links to them. As .txt,
// so browsers display them instead of downloading.
import { copyFile, mkdir } from 'node:fs/promises'

const FILES: [string, string][] = [
  ['node_modules/unkernel/LICENSE-MIT', 'unkernel-sdk-MIT.txt'],
  ['node_modules/unkernel/LICENSE', 'unkernel-kernel-GPL-2.0.txt'],
  ['node_modules/unkernel/THIRD-PARTY.md', 'unkernel-THIRD-PARTY.txt'],
  ['node_modules/@xterm/xterm/LICENSE', 'xterm-MIT.txt'],
  ['node_modules/@xterm/addon-fit/LICENSE', 'xterm-addon-fit-MIT.txt'],
  ['node_modules/react/LICENSE', 'react-MIT.txt'],
  ['LICENSE', 'terminaut-MIT.txt'],
  ['LICENSE-CONTENT.md', 'terminaut-lessons-CC-BY-SA-4.0.txt'],
]

await mkdir('public/licenses', { recursive: true })
await Promise.all(FILES.map(([from, to]) => copyFile(from, `public/licenses/${to}`)))
console.log(`Copied ${FILES.length} license files to public/licenses/`)
