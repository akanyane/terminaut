import type { KernelHandle } from 'unkernel'
import type { Check, Lesson, Script } from './lessons/index.ts'

export interface CheckResult {
  check: Check
  ok: boolean
}

export function runScript(vm: KernelHandle, { script, as = 'user' }: Script) {
  return vm.exec('bash', ['-c', script], { user: as, timeout: 60_000 })
}

/** Puts the machine in the lesson's starting state. If a step fails, throws the script's own error. */
export async function setupLesson(vm: KernelHandle, lesson: Lesson) {
  for (const step of lesson.setup) {
    const { exitCode, stderr } = await runScript(vm, step)
    if (exitCode !== 0) throw new Error(stderr.trim() || `exit ${exitCode}`)
  }
}

export async function checkLesson(vm: KernelHandle, lesson: Lesson): Promise<CheckResult[]> {
  const results: CheckResult[] = []
  for (const check of lesson.checks) {
    const { exitCode } = await runScript(vm, check)
    results.push({ check, ok: exitCode === 0 })
  }
  return results
}
