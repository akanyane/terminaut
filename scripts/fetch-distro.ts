// Baixa a imagem do Debian da release do unkernel que está instalada e confere o SHA-256.
// Fica em public/distros/ (fora do git): o navegador lê só os pedaços que usa.
import { createHash } from 'node:crypto'
import { mkdir, rename, stat } from 'node:fs/promises'
import pkg from 'unkernel/package.json' with { type: 'json' }

const DISTRO = 'debian'
const base = `https://github.com/pithings/unkernel/releases/download/v${pkg.version}`
const dest = `public/distros/${DISTRO}.erofs`

const index = await (await fetch(`${base}/distros.json`)).json()
const entry = index.distros.find((d: { name: string }) => d.name === DISTRO)
if (!entry) throw new Error(`${DISTRO} não está na release v${pkg.version}`)

async function sha256(path: string) {
  const hash = createHash('sha256')
  for await (const chunk of Bun.file(path).stream()) hash.update(chunk)
  return hash.digest('hex')
}

if ((await stat(dest).catch(() => null))?.size === entry.size && (await sha256(dest)) === entry.sha256) {
  console.log(`${dest} já está atualizado (${entry.image})`)
  process.exit(0)
}

console.log(`Baixando ${entry.file} (${(entry.size / 1048576).toFixed(0)} MiB) de v${pkg.version}...`)
await mkdir('public/distros', { recursive: true })
const res = await fetch(`${base}/${entry.file}`)
if (!res.ok) throw new Error(`HTTP ${res.status} ao baixar ${entry.file}`)
await Bun.write(`${dest}.part`, res)
if ((await sha256(`${dest}.part`)) !== entry.sha256) throw new Error('SHA-256 não confere, download corrompido')
await rename(`${dest}.part`, dest)
console.log(`Pronto: ${dest} (${entry.image})`)
