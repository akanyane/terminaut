/** Texto com marcação simples: `código`, **negrito** e *itálico*. */
export function Code({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.length > 1) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}
