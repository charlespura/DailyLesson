export type Accent = 'indigo' | 'emerald' | 'violet' | 'orange' | 'pink' | 'sky' | 'teal' | 'rose'

export type Block =
  | { type: 'text'; title: string; body: string; bullets?: string[] }
  | { type: 'cards'; title: string; items: { label?: string; title: string; body: string; example?: string }[] }
  | { type: 'accordion'; title: string; items: { title: string; summary?: string; body: string }[] }
  | { type: 'steps'; title: string; items: { title: string; body?: string }[] }
  | { type: 'checklist'; title: string; tone: 'warn' | 'good'; items: string[] }
  | { type: 'flow'; title: string; caption: string; steps: string[] }
  | { type: 'commands'; title: string; items: { cmd: string; body: string }[] }

export interface QuizQuestion {
  question: string
  options: string[]
  /** Index into `options` of the correct answer. */
  answer: number
}

export interface Quiz {
  title: string
  /** Optional per-question time limit in seconds. */
  timeLimit?: number
  questions: QuizQuestion[]
}

export interface Person {
  name: string
  github: string
}

export interface Lesson {
  day: number
  slug: string
  title: string
  date?: string
  accent: Accent
  summary: string
  blocks: Block[]
  quiz?: Quiz
  contributors?: Person[]
}

export interface UpcomingLesson {
  day: number
  title: string
  /** Lab activities related to this day, if any. */
  labs?: string[]
}

export interface Lab {
  slug: string
  title: string
  date?: string
  topic: string
  description: string
  accent: Accent
}
