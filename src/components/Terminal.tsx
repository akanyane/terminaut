import { FitAddon } from '@xterm/addon-fit'
import { Terminal as XTerm } from '@xterm/xterm'
import '@xterm/xterm/css/xterm.css'
import { useEffect, useRef } from 'react'
import type { KernelHandle, Pty } from 'unkernel'
import { UI, type Lang } from '../i18n'

/** Um terminal xterm.js ligado a um shell de login no Debian. Se o shell sair, abre outro. */
export function Terminal({ vm, lang }: { vm: KernelHandle; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null)
  // Num ref, para trocar o idioma sem reabrir o terminal
  const langRef = useRef(lang)
  useEffect(() => {
    langRef.current = lang
  }, [lang])

  useEffect(() => {
    const term = new XTerm({
      cursorBlink: true,
      fontFamily: '"JetBrains Mono", "Fira Code", ui-monospace, monospace',
      fontSize: 14,
      theme: { background: '#0d1117', foreground: '#e6edf3', cursor: '#7ee787' },
    })
    const fit = new FitAddon()
    term.loadAddon(fit)
    term.open(ref.current!)
    fit.fit()
    term.focus()

    let pty: Pty | null = null
    let disposed = false

    const openShell = async () => {
      while (!disposed) {
        pty = await vm.spawn(undefined, undefined, { cols: term.cols, rows: term.rows })
        if (disposed) {
          await pty.close()
          return
        }
        const reader = pty.output.getReader()
        for (;;) {
          const { done, value } = await reader.read()
          if (done || disposed) break
          term.write(value)
        }
        await pty.ended
        if (!disposed) term.write(`\r\n\x1b[2m${UI.shellEnded[langRef.current]}\x1b[0m\r\n`)
      }
    }
    openShell().catch((err) => {
      if (!disposed) term.write(`\r\n\x1b[31m${UI.terminalError[langRef.current]}: ${String(err)}\x1b[0m\r\n`)
    })

    const input = term.onData((data) => void pty?.write(data))
    const resize = term.onResize(({ cols, rows }) => pty?.resize(cols, rows))
    // Ajusta no próximo quadro, para o redimensionamento não disparar o observer de novo
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => fit.fit())
    })
    observer.observe(ref.current!)

    return () => {
      disposed = true
      observer.disconnect()
      cancelAnimationFrame(frame)
      input.dispose()
      resize.dispose()
      void pty?.close()
      term.dispose()
    }
  }, [vm])

  return <div className="term-host" ref={ref} />
}
