// Valida as lições num Debian de verdade (o mesmo do navegador, rodando no Node):
// a preparação funciona, as verificações reprovam antes e aprovam depois da
// solução comentada da própria lição, e reiniciar a lição volta tudo ao começo.
//   node scripts/test-lessons.ts
import { createKernel } from 'unkernel'
import { LESSONS } from '../src/lessons/index.ts'
import { checkLesson, runScript, setupLesson } from '../src/runner.ts'

const started = Date.now()
const vm = await createKernel({ distro: 'public/distros/debian.erofs' })
console.log(`Debian no ar em ${((Date.now() - started) / 1000).toFixed(1)} s\n`)

let failures = 0
const fail = (msg: string) => {
  failures++
  console.log(`  ✗ ${msg}`)
}

for (const lesson of LESSONS) {
  console.log(`▸ ${lesson.title.pt} / ${lesson.title.en}`)
  if (!lesson.title.en || lesson.intro.some((p) => !p.pt || !p.en)) fail('texto faltando em algum idioma')
  try {
    for (const round of ['primeira vez', 'reiniciada']) {
      await setupLesson(vm, lesson)
      for (const r of (await checkLesson(vm, lesson)).filter((r) => r.ok)) {
        fail(`(${round}) passou antes da solução: ${r.check.label.pt}`)
      }

      // A solução comentada, como o aluno digitaria: um comando por vez, parando no primeiro erro
      const solution = ['set -e', ...lesson.solution.map((s) => s.code), 'sleep 0.5'].join('\n')
      const run = await runScript(vm, { script: solution })
      if (run.exitCode !== 0) fail(`(${round}) a solução saiu com ${run.exitCode}: ${run.stderr.trim()}`)
      if (round === 'primeira vez') console.log(run.stdout.trim().split('\n').map((l) => `    │ ${l}`).join('\n'))

      for (const r of await checkLesson(vm, lesson)) {
        if (r.ok) console.log(`  ✓ (${round}) ${r.check.label.pt}`)
        else fail(`(${round}) não passou com a solução: ${r.check.label.pt}`)
      }
    }
  } catch (err) {
    fail(String(err))
  }
}

await vm.exec('poweroff', [], { user: 'root' }).catch(() => {})
console.log(failures ? `\n${failures} falha(s)` : '\nTodas as lições passaram')
process.exit(failures ? 1 : 0)
