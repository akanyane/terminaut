import { UI, type Lang } from '../i18n'
import type { Lesson } from '../lessons'
import type { CheckResult } from '../runner'
import { Code } from './Code'
import { CommandCard } from './CommandCard'

interface Props {
  lesson: Lesson
  lang: Lang
  number: number
  status: 'preparing' | 'ready' | 'checking'
  results: CheckResult[] | null
  done: boolean
  hasNext: boolean
  onCheck: () => void
  onReset: () => void
  onNext: () => void
}

export function LessonPanel({ lesson, lang, number, status, results, done, hasNext, onCheck, onReset, onNext }: Props) {
  const passed = results?.every((r) => r.ok) ?? false
  const busy = status !== 'ready'

  return (
    <article className="lesson">
      <header className="lesson-head">
        <p className="eyebrow">{UI.lesson[lang]} {number}</p>
        <h2>{lesson.title[lang]} {done && <span className="badge">{UI.completed[lang]}</span>}</h2>
        <p className="goal">
          <strong>{UI.goal[lang]}:</strong> <Code text={lesson.goal[lang]} />
        </p>
      </header>

      <section className="intro">
        {lesson.intro.map((p) => <p key={p.pt}><Code text={p[lang]} /></p>)}
      </section>

      <section>
        <h3>{UI.commands[lang]}</h3>
        <div className="commands">
          {lesson.commands.map((c) => <CommandCard key={c.name} command={c} lang={lang} />)}
        </div>
      </section>

      <section className="mission">
        <h3>{UI.mission[lang]}</h3>
        <p className="muted">{UI.missionNote[lang]}</p>
        <ol className="tasks">
          {lesson.tasks.map((task) => (
            <li key={task.text.pt}>
              <p className="task-text"><Code text={task.text[lang]} /></p>
              {task.detail && <p className="task-detail"><Code text={task.detail[lang]} /></p>}
            </li>
          ))}
        </ol>

        <details className="reveal">
          <summary>{UI.hints[lang]}</summary>
          <ul>{lesson.hints.map((h) => <li key={h.pt}><Code text={h[lang]} /></li>)}</ul>
        </details>

        <details className="reveal">
          <summary>{UI.solution[lang]}</summary>
          <p className="muted">{UI.solutionNote[lang]}</p>
          <ol className="solution">
            {lesson.solution.map((s) => (
              <li key={s.code}>
                <pre><code>{s.code}</code></pre>
                <span><Code text={s.meaning[lang]} /></span>
              </li>
            ))}
          </ol>
        </details>

        <div className="actions">
          <button type="button" className="primary" onClick={onCheck} disabled={busy}>
            {status === 'checking' ? UI.checking[lang] : UI.check[lang]}
          </button>
          <button type="button" onClick={onReset} disabled={busy} title={UI.resetTitle[lang]}>
            {status === 'preparing' ? UI.preparing[lang] : UI.reset[lang]}
          </button>
        </div>

        {results && (
          <section className={passed ? 'results passed' : 'results'} aria-live="polite">
            <ul>
              {results.map(({ check, ok }) => (
                <li key={check.label.pt} className={ok ? 'ok' : 'fail'}>
                  <span aria-hidden>{ok ? '✓' : '✗'}</span> {check.label[lang]}
                </li>
              ))}
            </ul>
            {passed ? (
              <div className="success">
                <strong>{UI.success[lang]}</strong>
                {hasNext && <button type="button" className="primary" onClick={onNext}>{UI.next[lang]}</button>}
              </div>
            ) : (
              <p className="muted">{UI.almost[lang]}</p>
            )}
          </section>
        )}
      </section>
    </article>
  )
}
