import { useCallback } from 'react'
import { useStoredState } from './storage'

export interface QuizRecord {
  best: number
  last: number
  total: number
  attempts: number
}

interface Progress {
  completed: number[]
  quizzes: Record<string, QuizRecord>
}

const EMPTY: Progress = { completed: [], quizzes: {} }

export function useProgress() {
  const [progress, setProgress] = useStoredState<Progress>('dl-progress', EMPTY)

  const isCompleted = useCallback((day: number) => progress.completed.includes(day), [progress])

  const toggleCompleted = useCallback(
    (day: number) =>
      setProgress((p) => ({
        ...p,
        completed: p.completed.includes(day) ? p.completed.filter((d) => d !== day) : [...p.completed, day],
      })),
    [setProgress],
  )

  const recordQuiz = useCallback(
    (slug: string, score: number, total: number) =>
      setProgress((p) => {
        const prev = p.quizzes[slug]
        return {
          ...p,
          quizzes: {
            ...p.quizzes,
            [slug]: {
              best: Math.max(prev?.best ?? 0, score),
              last: score,
              total,
              attempts: (prev?.attempts ?? 0) + 1,
            },
          },
        }
      }),
    [setProgress],
  )

  const reset = useCallback(() => setProgress(EMPTY), [setProgress])

  return { progress, isCompleted, toggleCompleted, recordQuiz, reset }
}
