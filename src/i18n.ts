import { useState } from 'react'

export type Lang = 'pt' | 'en'
export type Text = Record<Lang, string>

const KEY = 'terminaut:lang'

function initialLang(): Lang {
  const saved = localStorage.getItem(KEY)
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

/** The interface language, saved in the browser. On the first visit it follows the browser's language. */
export function useLang() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const change = (next: Lang) => {
    setLang(next)
    localStorage.setItem(KEY, next)
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en'
  }
  return [lang, change] as const
}

/** Interface strings (lesson content lives in src/lessons/). */
export const UI = {
  progress: { pt: '{done} de {total} lições concluídas', en: '{done} of {total} lessons completed' },
  ready: { pt: 'Debian 13 ligado em {s} s, no seu navegador', en: 'Debian 13 booted in {s} s, in your browser' },
  bootFailed: { pt: 'A máquina não ligou', en: 'The machine failed to start' },
  tryAgain: { pt: 'Tentar de novo', en: 'Try again' },
  language: { pt: 'Idioma', en: 'Language' },
  lessons: { pt: 'Lições', en: 'Lessons' },
  lesson: { pt: 'Lição', en: 'Lesson' },
  completed: { pt: 'concluída', en: 'completed' },
  goal: { pt: 'O que você vai aprender', en: "What you'll learn" },
  commands: { pt: 'Comandos e símbolos desta lição', en: 'Commands and symbols in this lesson' },
  shortFor: { pt: 'vem do inglês', en: 'short for' },
  options: { pt: 'Opções', en: 'Options' },
  examples: { pt: 'Exemplos', en: 'Examples' },
  mission: { pt: 'Sua missão', en: 'Your mission' },
  missionNote: {
    pt: 'Digite os comandos no terminal ao lado. Quando terminar, clique em Verificar.',
    en: 'Type the commands in the terminal. When you are done, click Check.',
  },
  hints: { pt: 'Precisa de uma dica?', en: 'Need a hint?' },
  solution: { pt: 'Ver a solução comentada', en: 'Show the explained solution' },
  solutionNote: {
    pt: 'Tente sozinho antes: errar e descobrir o porquê é a melhor parte. Se quiser, digite estes comandos um por um.',
    en: 'Try on your own first: getting it wrong and finding out why is the best part. If you want, type these commands one by one.',
  },
  check: { pt: 'Verificar', en: 'Check' },
  checking: { pt: 'Verificando…', en: 'Checking…' },
  reset: { pt: 'Reiniciar lição', en: 'Restart lesson' },
  resetTitle: { pt: 'Desfaz o que você fez nesta lição', en: 'Undoes what you did in this lesson' },
  preparing: { pt: 'Preparando a máquina…', en: 'Preparing the machine…' },
  success: { pt: 'Mandou bem! 🎉', en: 'Well done! 🎉' },
  almost: { pt: 'Quase lá: confira os itens em vermelho.', en: 'Almost there: look at the items in red.' },
  next: { pt: 'Próxima lição →', en: 'Next lesson →' },
  setupFailed: { pt: 'A preparação da lição falhou', en: 'Preparing the lesson failed' },
  shellEnded: { pt: '[o shell terminou, abrindo outro]', en: '[the shell exited, opening a new one]' },
  terminalError: { pt: 'Erro no terminal', en: 'Terminal error' },
  footnote: {
    pt: 'Este Debian roda inteiro no seu navegador, com o {link}. Pode quebrar à vontade: recarregar a página liga uma máquina nova. Ela ainda não tem internet.',
    en: 'This Debian runs entirely in your browser, with {link}. Feel free to break it: reloading the page boots a fresh machine. It has no internet access yet.',
  },
  credits: { pt: 'Licenças e créditos', en: 'Licenses and credits' },
  shortcuts: {
    pt: 'Atalhos: Tab completa nomes, ↑ repete comandos anteriores, Ctrl+C cancela, Ctrl+L limpa a tela.',
    en: 'Shortcuts: Tab completes names, ↑ recalls earlier commands, Ctrl+C cancels, Ctrl+L clears the screen.',
  },
} satisfies Record<string, Text>

/** Translates and fills in {variables}. */
export function t(text: Text, lang: Lang, vars: Record<string, string | number> = {}) {
  return text[lang].replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`))
}
