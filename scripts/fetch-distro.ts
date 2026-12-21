// Downloads the Debian image from the release of the installed unkernel version and
// verifies its SHA-256. It lives in public/distros/ (not in git): the browser reads
// only the parts it needs, with range requests.
import { createHash } from 'node:crypto'
import { mkdir, rename, stat } from 'node:fs/promises'
import pkg from 'unkernel/package.json' with { type: 'json' }

const DISTRO = 'debian'
const base = `https://github.com/pithings/unkernel/releases/download/v${pkg.version}`
const dest = `public/distros/${DISTRO}.erofs`

const index = await (await fetch(`${base}/distros.json`)).json()
const entry = index.distros.find((d: { name: string }) => d.name === DISTRO)
if (!entry) throw new Error(`${DISTRO} is not in release v${pkg.version}`)

async function sha256(path: string) {
  const hash = createHash('sha256')
  for await (const chunk of Bun.file(path).stream()) hash.update(chunk)
  return hash.digest('hex')
}

if ((await stat(dest).catch(() => null))?.size === entry.size && (await sha256(dest)) === entry.sha256) {
  console.log(`${dest} is up to date (${entry.image})`)
  process.exit(0)
}

console.log(`Downloading ${entry.file} (${(entry.size / 1048576).toFixed(0)} MiB) from v${pkg.version}...`)
await mkdir('public/distros', { recursive: true })
const res = await fetch(`${base}/${entry.file}`)
if (!res.ok) throw new Error(`HTTP ${res.status} while downloading ${entry.file}`)
await Bun.write(`${dest}.part`, res)
if ((await sha256(`${dest}.part`)) !== entry.sha256) throw new Error('SHA-256 mismatch: the download is corrupt')
await rename(`${dest}.part`, dest)
console.log(`Done: ${dest} (${entry.image})`)
