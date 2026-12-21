import type { BootProgress, KernelHandle } from 'unkernel'
import type { Lang, Text } from './i18n'

const STAGES: Record<string, Text> = {
  check: { pt: 'Verificando o navegador', en: 'Checking the browser' },
  worker: { pt: 'Iniciando as CPUs', en: 'Starting the CPUs' },
  download: { pt: 'Baixando o kernel', en: 'Downloading the kernel' },
  compile: { pt: 'Compilando o kernel', en: 'Compiling the kernel' },
  compiled: { pt: 'Kernel compilado', en: 'Kernel compiled' },
  memory: { pt: 'Reservando a memória', en: 'Allocating memory' },
  instantiate: { pt: 'Preparando a máquina', en: 'Preparing the machine' },
  start: { pt: 'Ligando o Linux', en: 'Starting Linux' },
}

export const stageLabel = (stage: string, lang: Lang) => STAGES[stage]?.[lang] ?? stage

let booting: Promise<KernelHandle> | null = null

/**
 * Boots a single Debian per page. It lives outside React because StrictMode mounts
 * components twice in development, and each mount would boot a machine.
 */
export function bootDebian(onProgress: (p: BootProgress) => void): Promise<KernelHandle> {
  booting ??= (async () => {
    // The SDK is 1.5 MB: loaded separately, the page shows up before it
    const { checkSupport, createKernel } = await import('unkernel')
    const support = await checkSupport()
    if (!support.ok) {
      throw new Error(support.problems.join('; '))
    }
    // Several CPUs only work on a cross-origin isolated page (see vite.config.ts)
    const isolated = globalThis.crossOriginIsolated === true
    return createKernel({
      distro: new URL('/distros/debian.erofs', location.href).href,
      worker: isolated,
      cpus: isolated ? 2 : 1,
      onProgress,
    })
  })()
  return booting
}
