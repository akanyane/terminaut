import type { Text } from '../i18n.ts'

export type RunAs = 'user' | 'root'

export interface Script {
  script: string
  /** Padrão: 'user', o aluno (uid 1000, home /home/user, com sudo). */
  as?: RunAs
}

export interface Check extends Script {
  label: Text
}

/** Um comando (ou símbolo do shell) explicado. */
export interface Command {
  name: string
  /** Quando o nome é uma sigla ou abreviação: de onde vem, em inglês ("make directory"). */
  shortFor?: string
  /** O que o nome quer dizer. Pode faltar em inglês, quando o nome já é uma palavra óbvia. */
  gloss?: Partial<Text>
  /** O que faz, numa frase. Trechos entre `crases` viram código. */
  summary: Text
  options?: { flag: string; meaning: Text }[]
  examples?: { code: string; meaning: Text }[]
}

export interface Task {
  text: Text
  /** Por que fazer e como conferir sozinho. */
  detail?: Text
}

export interface Step {
  code: string
  meaning: Text
}

export interface Lesson {
  id: string
  title: Text
  goal: Text
  intro: Text[]
  commands: Command[]
  tasks: Task[]
  hints: Text[]
  /** A solução comentada. É a mesma que o teste automático roda, então sempre funciona. */
  solution: Step[]
  /** Roda ao abrir ou reiniciar a lição: deve deixar a máquina sempre no mesmo estado. */
  setup: Script[]
  checks: Check[]
}
