# Terminaut

An open platform to learn Linux (Debian/Ubuntu) by practicing in a real terminal.
Debian 13 runs **entirely in the browser** with [unkernel](https://github.com/pithings/unkernel),
a Linux kernel compiled to WebAssembly. There is no server and no Docker: every student gets
their own machine, which boots in under a second.

The interface and the lessons are available in English and Portuguese.

```sh
bun install
bun dev              # downloads the Debian image (74 MiB, first time only) and serves localhost:5173
bun run build        # builds dist/, ready for any static host
bun run test:lessons # checks every lesson against a real Debian, in Node
bun run lint
```

## How it works

- `src/vm.ts` boots Debian (`createKernel`) once per page.
- `src/components/Terminal.tsx` connects [xterm.js](https://xtermjs.org/) to a Debian login shell (`vm.spawn`).
- `src/lessons/` holds one lesson per file, as plain data: explanations, commands, tasks, hints,
  an explained solution, and the setup and check scripts.
- `src/runner.ts` runs those scripts inside the machine with `vm.exec`. A check passes when it exits with 0.
- `src/i18n.ts` holds the interface strings. Every text exists in both languages (`{ pt, en }`),
  and the switcher at the top changes the language.
- Progress is saved in `localStorage`. The machine is not: reloading the page boots a fresh Debian.

## Writing a lesson

Create `src/lessons/07-name.ts` and add the lesson to `src/lessons/index.ts`. The fields are
documented in `src/lessons/types.ts`:

- `goal` and `intro`: what the student will learn, and the concepts, before the commands.
- `commands`: one card per command or symbol. Use `shortFor` when the name is an abbreviation
  (`mkdir` = *make directory*) and `gloss` for what it means (`cut` = "cortar" in Portuguese).
- `tasks`: what to do (`text`), and why and how to check it yourself (`detail`).
- `solution`: the explained solution, one command per step. The test runs exactly these commands.
- `setup`: puts the machine in the starting state. It must also work when the lesson is restarted.
- `checks`: each one is a `bash` script that exits with 0 when the task is done. Use `as: 'root'`
  to run as administrator; the default is the student (`user`, with `sudo`).
- Text supports `code`, **bold** and *italic*.

Then run `bun run test:lessons`. For each lesson, the test checks that the checks fail before the
solution, pass with the explained solution, and fail again after the lesson is restarted. It also
reports text missing in either language.

## Deploying

The kernel runs several CPUs in Web Workers, which requires a *cross-origin isolated* page.
The host must send these headers (`vite.config.ts` already does in dev and preview):

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Without them the machine still boots, but with a single CPU. The Debian image in `dist/distros/`
must be served with `Range` request support, as common static hosts do.

## Current limits

- **No internet:** unkernel's default network proxy only accepts its own site. For `apt install`,
  host a [Wisp](https://github.com/MercuryWorkshop/wisp-protocol) proxy and pass it to
  `createKernel({ net: wispBackend(...) })`.
- **No `systemd`:** the stock Debian image uses `kw-init`. Lessons on `systemctl` need a custom image.
- **Debian only:** there is no ready-made Ubuntu image (see "Adding a distro" in the unkernel repository).
- **Recent browsers:** Chrome/Edge 137+, Firefox 153+, Safari 27+.

## Licenses

- **Code:** MIT (`LICENSE`).
- **Lessons** (`src/lessons/`): CC BY-SA 4.0 (`LICENSE-CONTENT.md`).
- **Dependencies:** `bun run licenses` (which runs with `dev` and `build`) copies the license notices
  of unkernel, xterm.js and React to `public/licenses/`. The app shows them under "Licenses and
  credits", including a link to the source code of the exact kernel version (GPL-2.0).
- Terminaut is not affiliated with unkernel, Debian or the Linux Foundation. It hosts its own
  Debian image and does not use unkernel's infrastructure (download server and network proxy).
