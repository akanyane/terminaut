import { useState } from 'react'

const KEY = 'terminaut:progress'

interface Progress {
  current: string
  done: string[]
}

function load(fallback: string): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '') as Progress
    if (typeof saved.current === 'string' && Array.isArray(saved.done)) return saved
  } catch {
    // nothing saved yet, or saved in an old format
  }
  return { current: fallback, done: [] }
}

/** The current lesson and the completed ones, saved in the browser. */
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
