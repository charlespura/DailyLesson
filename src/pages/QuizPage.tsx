import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLesson } from '../data/lessons'
import { accents } from '../data/accents'
import type { Lesson, Quiz } from '../data/types'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ClockIcon, XIcon } from '../components/Icons'
import { BackLink, Button, Card, ProgressBar, buttonClass } from '../components/ui'
import { useProgress } from '../lib/progress'
import { cn } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import NotFound from './NotFound'

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
type Answer = number | null

export default function QuizPage() {
  const { slug = '' } = useParams()
  const lesson = getLesson(slug)
  useDocumentTitle(lesson?.quiz ? lesson.quiz.title : 'Not found')
  if (!lesson?.quiz) return <NotFound />
  return <QuizRunner key={lesson.slug} lesson={lesson} quiz={lesson.quiz} />
}

function QuizRunner({ lesson, quiz }: { lesson: Lesson; quiz: Quiz }) {
  const a = accents[lesson.accent]
  const { recordQuiz, progress } = useProgress()
  const [phase, setPhase] = useState<'intro' | 'running' | 'done'>('intro')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>(() => quiz.questions.map(() => null))
  const total = quiz.questions.length
  const q = quiz.questions[current]!
  const selected = answers[current] ?? null
  const isLast = current === total - 1

  const finish = useCallback(
    (final: Answer[]) => {
      const score = final.reduce<number>((s, ans, i) => s + (ans === quiz.questions[i]!.answer ? 1 : 0), 0)
      recordQuiz(lesson.slug, score, total)
      setPhase('done')
    },
    [quiz, lesson.slug, total, recordQuiz],
  )

  const next = useCallback(() => {
    if (isLast) finish(answers)
    else setCurrent((c) => c + 1)
  }, [isLast, finish, answers])

  const choose = (i: number) =>
    setAnswers((prev) => {
      const copy = [...prev]
      copy[current] = i
      return copy
    })

  // Keyboard shortcuts: A–D / 1–4 to pick, Enter to continue.
  useEffect(() => {
    if (phase !== 'running') return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toUpperCase()
      const idx = /^[1-9]$/.test(k) ? Number(k) - 1 : LETTERS.indexOf(k)
      if (idx >= 0 && idx < q.options.length) {
        e.preventDefault()
        choose(idx)
      } else if (e.key === 'Enter' && selected !== null) {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const restart = () => {
    setAnswers(quiz.questions.map(() => null))
    setCurrent(0)
    setPhase('running')
  }

  const rec = progress.quizzes[lesson.slug]

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <BackLink to={`/lessons/${lesson.slug}`}>Day {lesson.day}: {lesson.title}</BackLink>

      {phase === 'intro' && (
        <Card className="mt-6 overflow-hidden">
          <div className={cn('h-2 bg-gradient-to-r', a.gradient)} />
          <div className="p-8 sm:p-10">
            <span className={cn('rounded-full px-3 py-1 text-sm font-semibold', a.soft)}>Day {lesson.day} quiz</span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{quiz.title}</h1>
            <ul className="mt-6 space-y-2 text-slate-600 dark:text-slate-300">
              <li className="flex gap-2"><CheckIcon width={18} height={18} className={cn('mt-0.5 shrink-0', a.text)} /> {total} multiple-choice questions</li>
              <li className="flex gap-2">
                <ClockIcon width={18} height={18} className={cn('mt-0.5 shrink-0', a.text)} />
                {quiz.timeLimit ? `${quiz.timeLimit} seconds per question — it moves on automatically when time runs out` : 'No time limit — go at your own pace'}
              </li>
              <li className="flex gap-2"><CheckIcon width={18} height={18} className={cn('mt-0.5 shrink-0', a.text)} /> See your score and the correct answers at the end</li>
            </ul>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Tip: press <kbd className="rounded border border-slate-300 px-1.5 font-mono text-xs dark:border-slate-700">A</kbd>–<kbd className="rounded border border-slate-300 px-1.5 font-mono text-xs dark:border-slate-700">D</kbd> to choose and{' '}
              <kbd className="rounded border border-slate-300 px-1.5 font-mono text-xs dark:border-slate-700">Enter</kbd> to continue.
            </p>
            {rec && <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">Your best: {rec.best}/{rec.total} · {rec.attempts} attempt{rec.attempts === 1 ? '' : 's'}</p>}
            <Button className={cn('mt-8 px-6 py-3 text-base', a.button)} onClick={() => setPhase('running')} autoFocus>
              Start quiz <ArrowRightIcon width={18} height={18} />
            </Button>
          </div>
        </Card>
      )}

      {phase === 'running' && (
        <div className="mt-6">
          <div className="flex items-center justify-between text-sm font-medium text-slate-500 dark:text-slate-400">
            <span>Question {current + 1} of {total}</span>
            {quiz.timeLimit && <Timer key={current} seconds={quiz.timeLimit} onExpire={next} />}
          </div>
          <ProgressBar value={(current + (selected !== null ? 1 : 0)) / total} className="mt-2" barClass={a.bg} />

          <Card className="mt-6 p-6 sm:p-8">
            <h1 id="question" className="text-2xl font-bold leading-snug text-slate-900 dark:text-white">{q.question}</h1>
            <div role="radiogroup" aria-labelledby="question" className="mt-6 space-y-3">
              {q.options.map((opt, i) => {
                const active = selected === i
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => choose(i)}
                    className={cn(
                      'flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                      active
                        ? cn(a.border, 'bg-slate-50 dark:bg-slate-800/60')
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-800/40',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition',
                        active ? cn(a.bg, 'text-white') : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                      )}
                    >
                      {LETTERS[i]}
                    </span>
                    <span className="font-medium text-slate-800 dark:text-slate-100">{opt}</span>
                  </button>
                )
              })}
            </div>
          </Card>

          <div className="mt-6 flex items-center justify-between gap-3">
            {!quiz.timeLimit && current > 0 ? (
              <Button variant="ghost" onClick={() => setCurrent((c) => c - 1)}>
                <ArrowLeftIcon width={16} height={16} /> Previous
              </Button>
            ) : (
              <span />
            )}
            <Button className={a.button} onClick={next} disabled={selected === null && !quiz.timeLimit}>
              {isLast ? 'Finish' : selected === null ? 'Skip' : 'Next'} <ArrowRightIcon width={16} height={16} />
            </Button>
          </div>
        </div>
      )}

      {phase === 'done' && <Results lesson={lesson} quiz={quiz} answers={answers} onRetry={restart} />}
    </div>
  )
}

function Timer({ seconds, onExpire }: { seconds: number; onExpire: () => void }) {
  const [left, setLeft] = useState(seconds)
  const expire = useRef(onExpire)
  expire.current = onExpire
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    if (left <= 0) expire.current()
  }, [left])
  const low = left <= 10
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono tabular-nums transition',
        low ? 'animate-pulse bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
      )}
      aria-live={low ? 'polite' : 'off'}
    >
      <ClockIcon width={14} height={14} /> {Math.max(0, left)}s
    </span>
  )
}

function Results({ lesson, quiz, answers, onRetry }: { lesson: Lesson; quiz: Quiz; answers: Answer[]; onRetry: () => void }) {
  const a = accents[lesson.accent]
  const total = quiz.questions.length
  const score = answers.reduce<number>((s, ans, i) => s + (ans === quiz.questions[i]!.answer ? 1 : 0), 0)
  const pct = Math.round((score / total) * 100)
  const msg = pct === 100 ? 'Perfect score! 🎉' : pct >= 80 ? 'Great job! 🙌' : pct >= 50 ? 'Nice effort — review and try again.' : 'Keep going — re-read the lesson and retry.'
  const R = 52
  const C = 2 * Math.PI * R

  return (
    <div className="mt-6 space-y-6">
      <Card className="flex flex-col items-center p-8 text-center sm:p-10">
        <div className="relative h-36 w-36">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={R} fill="none" strokeWidth="10" className="stroke-slate-200 dark:stroke-slate-800" />
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - score / total)}
              className={cn('transition-all duration-700', pct >= 80 ? 'stroke-emerald-500' : pct >= 50 ? 'stroke-amber-500' : 'stroke-rose-500')}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{score}/{total}</span>
            <span className="text-sm text-slate-500">{pct}%</span>
          </div>
        </div>
        <h1 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">{msg}</h1>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button className={a.button} onClick={onRetry}>Try again</Button>
          <Link to={`/lessons/${lesson.slug}`} className={buttonClass('secondary')}>Review lesson</Link>
          <Link to="/" className={buttonClass('ghost')}>All lessons</Link>
        </div>
      </Card>

      <section aria-labelledby="review">
        <h2 id="review" className="text-xl font-bold text-slate-900 dark:text-white">Answer review</h2>
        <ol className="mt-4 space-y-3">
          {quiz.questions.map((q, i) => {
            const ans = answers[i]
            const right = ans === q.answer
            return (
              <li key={q.question}>
                <Card className="p-5">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                        right ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400',
                      )}
                      aria-label={right ? 'Correct' : 'Incorrect'}
                    >
                      {right ? <CheckIcon width={14} height={14} /> : <XIcon width={14} height={14} />}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white">{i + 1}. {q.question}</p>
                      <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-400">
                        Correct: <strong>{LETTERS[q.answer]}. {q.options[q.answer]}</strong>
                      </p>
                      {!right && (
                        <p className="mt-1 text-sm text-rose-600 dark:text-rose-400">
                          Your answer: {ans === null || ans === undefined ? <em>No answer</em> : `${LETTERS[ans]}. ${q.options[ans]}`}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
