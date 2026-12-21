import { useCallback, useEffect, useRef, useState } from 'react'
import type { KernelHandle } from 'unkernel'
import { Credits } from './components/Credits'
import { LessonPanel } from './components/LessonPanel'
import { Terminal } from './components/Terminal'
import { UI, t, useLang } from './i18n'
import { LESSONS, type Lesson } from './lessons'
import { checkLesson, setupLesson, type CheckResult } from './runner'
import { useProgress } from './useProgress'
import { bootDebian, stageLabel } from './vm'

type Boot =
  | { status: 'booting'; stage: string }
  | { status: 'ready'; vm: KernelHandle; seconds: number }
  | { status: 'error'; message: string }

type LessonState = 'preparing' | 'ready' | 'failed'

export default function App() {
  const [lang, setLang] = useLang()
  const [boot, setBoot] = useState<Boot>({ status: 'booting', stage: 'check' })
  const { current, done, open, complete } = useProgress(LESSONS[0].id)
  const [states, setStates] = useState<Record<string, LessonState>>({})
  const [results, setResults] = useState<{ id: string; list: CheckResult[] } | null>(null)
  const [checking, setChecking] = useState(false)
  const [showCredits, setShowCredits] = useState(false)
  const [error, setError] = useState<{ prefix?: string; message: string } | null>(null)
  const inflight = useRef(new Set<string>())

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const index = Math.max(0, LESSONS.findIndex((l) => l.id === current))
  const lesson = LESSONS[index]
  const vm = boot.status === 'ready' ? boot.vm : null

  const prepare = useCallback(async (vm: KernelHandle, lesson: Lesson) => {
    if (inflight.current.has(lesson.id)) return
    inflight.current.add(lesson.id)
    setStates((s) => ({ ...s, [lesson.id]: 'preparing' }))
    setResults((r) => (r?.id === lesson.id ? null : r))
    try {
      await setupLesson(vm, lesson)
      setStates((s) => ({ ...s, [lesson.id]: 'ready' }))
    } catch (err) {
      setStates((s) => ({ ...s, [lesson.id]: 'failed' }))
      setError({ prefix: 'setupFailed', message: err instanceof Error ? err.message : String(err) })
    } finally {
      inflight.current.delete(lesson.id)
    }
  }, [])

  // The lesson that is open when the machine finishes booting (the student may switch during boot)
  const lessonRef = useRef(lesson)
  useEffect(() => {
    lessonRef.current = lesson
  }, [lesson])

  useEffect(() => {
    const started = performance.now()
    bootDebian((p) => setBoot({ status: 'booting', stage: p.stage }))
      .then((vm) => {
        setBoot({ status: 'ready', vm, seconds: (performance.now() - started) / 1000 })
        void prepare(vm, lessonRef.current)
      })
      .catch((err: unknown) => setBoot({ status: 'error', message: err instanceof Error ? err.message : String(err) }))
  }, [prepare])

  const check = async () => {
    if (!vm) return
    setChecking(true)
    setError(null)
    try {
      const list = await checkLesson(vm, lesson)
      setResults({ id: lesson.id, list })
      if (list.every((r) => r.ok)) complete(lesson.id)
    } catch (err) {
      setError({ message: err instanceof Error ? err.message : String(err) })
    } finally {
      setChecking(false)
    }
  }

  // Each lesson is prepared the first time it is opened
  const goTo = (id: string) => {
    setError(null)
    open(id)
    const next = LESSONS.find((l) => l.id === id)
    if (vm && next && !states[id]) void prepare(vm, next)
  }

  const lessonState = states[lesson.id]
  const status = !vm || lessonState !== 'ready' ? 'preparing' : checking ? 'checking' : 'ready'

  return (
    <div className="app">
      <header className="topbar">
        <h1><span aria-hidden>🐧</span> Terminaut</h1>
        <p className="muted">{t(UI.progress, lang, { done: done.size, total: LESSONS.length })}</p>
        <p className={`machine ${boot.status}`} role="status">
          {boot.status === 'booting' && `${stageLabel(boot.stage, lang)}…`}
          {boot.status === 'ready' && t(UI.ready, lang, { s: boot.seconds.toFixed(1) })}
          {boot.status === 'error' && UI.bootFailed[lang]}
        </p>
        <div className="lang" role="group" aria-label={UI.language[lang]}>
          {(['pt', 'en'] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <aside className="sidebar">
        <nav aria-label={UI.lessons[lang]}>
          <ol className="lesson-list">
            {LESSONS.map((l, i) => (
              <li key={l.id}>
                <button
                  type="button"
                  aria-current={l.id === lesson.id ? 'step' : undefined}
                  onClick={() => goTo(l.id)}
                >
                  <span className="dot" aria-hidden>{done.has(l.id) ? '✓' : i + 1}</span>
                  {l.title[lang]}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <LessonPanel
          lesson={lesson}
          lang={lang}
          number={index + 1}
          status={status}
          results={results?.id === lesson.id ? results.list : null}
          done={done.has(lesson.id)}
          hasNext={index < LESSONS.length - 1}
          onCheck={check}
          onReset={() => vm && void prepare(vm, lesson)}
          onNext={() => goTo(LESSONS[index + 1].id)}
        />
        {error && (
          <p className="error" role="alert">
            {error.prefix === 'setupFailed' && `${UI.setupFailed[lang]}: `}
            {error.message}
          </p>
        )}

        <p className="footnote">
          {UI.footnote[lang].split('{link}')[0]}
          <a href="https://github.com/pithings/unkernel" target="_blank" rel="noreferrer">unkernel</a>
          {UI.footnote[lang].split('{link}')[1]}{' '}
          <button type="button" className="link" onClick={() => setShowCredits(true)}>{UI.credits[lang]}</button>
        </p>
        {showCredits && <Credits lang={lang} onClose={() => setShowCredits(false)} />}
      </aside>

      <main className="screen">
        {vm ? (
          <div className="screen-inner">
            <Terminal vm={vm} lang={lang} />
            <p className="shortcuts">{UI.shortcuts[lang]}</p>
          </div>
        ) : (
          <div className="boot">
            {boot.status === 'error' ? (
              <>
                <p className="error">{boot.message}</p>
                <button type="button" onClick={() => location.reload()}>{UI.tryAgain[lang]}</button>
              </>
            ) : (
              <>
                <div className="spinner" aria-hidden />
                <p>{boot.status === 'booting' && stageLabel(boot.stage, lang)}…</p>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
