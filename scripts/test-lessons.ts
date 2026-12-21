// Validates the lessons on a real Debian (the same one the browser runs, here in Node):
// setup works, the checks fail before and pass after the lesson's own explained
// solution, and restarting the lesson brings everything back to the start.
//   node scripts/test-lessons.ts
import { createKernel } from 'unkernel'
import { LESSONS } from '../src/lessons/index.ts'
import { checkLesson, runScript, setupLesson } from '../src/runner.ts'

const started = Date.now()
const vm = await createKernel({ distro: 'public/distros/debian.erofs' })
console.log(`Debian up in ${((Date.now() - started) / 1000).toFixed(1)} s\n`)

let failures = 0
const fail = (msg: string) => {
  failures++
  console.log(`  ✗ ${msg}`)
}

for (const lesson of LESSONS) {
  console.log(`▸ ${lesson.title.en}`)
  const texts = [lesson.title, lesson.goal, ...lesson.intro, ...lesson.hints, ...lesson.tasks.map((t) => t.text)]
  if (texts.some((t) => !t.pt || !t.en)) fail('text missing in one of the languages')
  try {
    for (const round of ['first run', 'restarted']) {
      await setupLesson(vm, lesson)
      for (const r of (await checkLesson(vm, lesson)).filter((r) => r.ok)) {
        fail(`(${round}) passed before the solution: ${r.check.label.en}`)
      }

      // The explained solution, as a student would type it: one command at a time, stopping at the first error
      const solution = ['set -e', ...lesson.solution.map((s) => s.code), 'sleep 0.5'].join('\n')
      const run = await runScript(vm, { script: solution })
      if (run.exitCode !== 0) fail(`(${round}) the solution exited with ${run.exitCode}: ${run.stderr.trim()}`)
      if (round === 'first run') console.log(run.stdout.trim().split('\n').map((l) => `    │ ${l}`).join('\n'))

      for (const r of await checkLesson(vm, lesson)) {
        if (r.ok) console.log(`  ✓ (${round}) ${r.check.label.en}`)
        else fail(`(${round}) did not pass with the solution: ${r.check.label.en}`)
      }
    }
  } catch (err) {
    fail(String(err))
  }
}

await vm.exec('poweroff', [], { user: 'root' }).catch(() => {})
console.log(failures ? `\n${failures} failure(s)` : '\nAll lessons passed')
process.exit(failures ? 1 : 0)
