import { useState } from 'react'

const KEY = 'terminauta:progress'

interface Progress {
  current: string
  done: string[]
}

function load(fallback: string): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '') as Progress
    if (typeof saved.current === 'string' && Array.isArray(saved.done)) return saved
  } catch {
    // nada salvo ainda, ou salvo num formato antigo
  }
  return { current: fallback, done: [] }
}

/** Lição atual e lições concluídas, guardadas no navegador. */
export function useProgress(firstLesson: string) {
  const [progress, setProgress] = useState(() => load(firstLesson))

  const update = (next: Progress) => {
    setProgress(next)
    localStorage.setItem(KEY, JSON.stringify(next))
  }

  return {
    current: progress.current,
    done: new Set(progress.done),
    open: (id: string) => update({ ...progress, current: id }),
    complete: (id: string) =>
      update({ ...progress, done: progress.done.includes(id) ? progress.done : [...progress.done, id] }),
  }
}
