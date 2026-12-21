import { UI, type Lang } from '../i18n'
import type { Command } from '../lessons'
import { Code } from './Code'

export function CommandCard({ command, lang }: { command: Command; lang: Lang }) {
  return (
    <details className="command" open>
      <summary>
        <code className="command-name">{command.name}</code>
        <span className="short-for">
          {command.shortFor && <>{UI.shortFor[lang]} <em>{command.shortFor}</em></>}
          {command.shortFor && command.gloss?.[lang] && ' · '}
          {command.gloss?.[lang]}
        </span>
      </summary>
      <div className="command-body">
        <p><Code text={command.summary[lang]} /></p>

        {command.options && (
          <dl className="options" aria-label={UI.options[lang]}>
            {command.options.map((o) => (
              <div key={o.flag}>
                <dt><code>{o.flag}</code></dt>
                <dd><Code text={o.meaning[lang]} /></dd>
              </div>
            ))}
          </dl>
        )}

        {command.examples && (
          <ul className="examples" aria-label={UI.examples[lang]}>
            {command.examples.map((e) => (
              <li key={e.code}>
                <pre><code>{e.code}</code></pre>
                <span><Code text={e.meaning[lang]} /></span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  )
}
