import type { Text } from '../i18n.ts'

export type RunAs = 'user' | 'root'

export interface Script {
  script: string
  /** Default: 'user', the student (uid 1000, home /home/user, with sudo). */
  as?: RunAs
}

export interface Check extends Script {
  label: Text
}

/** A command (or shell symbol), explained. */
export interface Command {
  name: string
  /** When the name is an abbreviation: what it stands for ("make directory"). */
  shortFor?: string
  /** What the name means. May be missing in English when the name is already a plain word. */
  gloss?: Partial<Text>
  /** What it does, in one sentence. Text between `backticks` is shown as code. */
  summary: Text
  options?: { flag: string; meaning: Text }[]
  examples?: { code: string; meaning: Text }[]
}

export interface Task {
  text: Text
  /** Why to do it and how to check it yourself. */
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
  /** The explained solution. The automated test runs exactly these commands, so it always works. */
  solution: Step[]
  /** Runs when the lesson is opened or restarted: must always leave the machine in the same state. */
  setup: Script[]
  checks: Check[]
}
