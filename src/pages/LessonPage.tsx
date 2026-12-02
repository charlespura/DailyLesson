import { Link, useParams } from 'react-router-dom'
import { getLesson, lessons } from '../data/lessons'
import { accents } from '../data/accents'
import { BlockView, blockId } from '../components/Blocks'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, GithubIcon } from '../components/Icons'
import { BackLink, Button, Card, buttonClass } from '../components/ui'
import { useProgress } from '../lib/progress'
import { cn, formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import NotFound from './NotFound'

export default function LessonPage() {
  const { slug = '' } = useParams()
  const lesson = getLesson(slug)
  useDocumentTitle(lesson ? `Day ${lesson.day}: ${lesson.title}` : 'Not found')
  const { isCompleted, toggleCompleted, progress } = useProgress()

  if (!lesson) return <NotFound />

  const a = accents[lesson.accent]
  const idx = lessons.indexOf(lesson)
  const prev = lessons[idx - 1]
  const next = lessons[idx + 1]
  const done = isCompleted(lesson.day)
  const rec = progress.quizzes[lesson.slug]

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div aria-hidden className={cn('absolute inset-0 bg-gradient-to-br opacity-[0.08]', a.gradient)} />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <BackLink to="/">All lessons</BackLink>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span className={cn('rounded-full px-3 py-1 font-semibold', a.soft)}>Day {lesson.day}</span>
            {lesson.date && <span className="text-slate-500 dark:text-slate-400">{formatDate(lesson.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>}
            {done && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckIcon width={14} height={14} /> Completed
              </span>
            )}
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">{lesson.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{lesson.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {lesson.quiz && (
              <Link to={`/lessons/${lesson.slug}/quiz`} className={buttonClass('primary', a.button)}>
                {rec ? 'Retake quiz' : 'Take the quiz'} <ArrowRightIcon width={16} height={16} />
              </Link>
            )}
            <Button variant="secondary" onClick={() => toggleCompleted(lesson.day)} aria-pressed={done}>
              {done ? <><CheckIcon width={16} height={16} className="text-emerald-600" /> Completed</> : 'Mark as complete'}
            </Button>
            {rec && <span className="text-sm text-slate-500 dark:text-slate-400">Best score: {rec.best}/{rec.total}</span>}
          </div>

          {lesson.contributors && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="text-sm text-slate-500 dark:text-slate-400">Contributors:</span>
              {lesson.contributors.map((p) => (
                <a
                  key={p.github}
                  href={`https://github.com/${p.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700"
                >
                  <GithubIcon width={14} height={14} /> {p.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_220px]">
        <div className="min-w-0 space-y-12">
          {lesson.blocks.map((b) => (
            <BlockView key={b.title} block={b} accent={lesson.accent} />
          ))}

          {/* Finish card */}
          <Card className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Finished reading?</h2>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                {lesson.quiz ? `Check what you learned with a ${lesson.quiz.questions.length}-question quiz.` : 'Mark this lesson as complete to track your progress.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {!done && (
                <Button variant="secondary" onClick={() => toggleCompleted(lesson.day)}>
                  Mark as complete
                </Button>
              )}
              {lesson.quiz && (
                <Link to={`/lessons/${lesson.slug}/quiz`} className={buttonClass('primary', a.button)}>
                  Take the quiz <ArrowRightIcon width={16} height={16} />
                </Link>
              )}
            </div>
          </Card>

          {/* Prev / next */}
          <nav aria-label="Lesson navigation" className="grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link to={`/lessons/${prev.slug}`} className="group rounded-2xl border border-slate-200 p-5 transition hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-900">
                <span className="flex items-center gap-1 text-sm text-slate-500"><ArrowLeftIcon width={14} height={14} /> Previous · Day {prev.day}</span>
                <span className="mt-1 block font-semibold text-slate-900 dark:text-white">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/lessons/${next.slug}`} className="group rounded-2xl border border-slate-200 p-5 text-right transition hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-900">
                <span className="flex items-center justify-end gap-1 text-sm text-slate-500">Next · Day {next.day} <ArrowRightIcon width={14} height={14} /></span>
                <span className="mt-1 block font-semibold text-slate-900 dark:text-white">{next.title}</span>
              </Link>
            )}
          </nav>
        </div>

        {/* TOC */}
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">On this page</p>
            <ul className="mt-3 space-y-1 border-l border-slate-200 dark:border-slate-800">
              {lesson.blocks.map((b) => (
                <li key={b.title}>
                  <a
                    href={`#${blockId(b.title)}`}
                    onClick={(e) => {
                      // HashRouter owns the URL hash, so scroll manually.
                      e.preventDefault()
                      document.getElementById(blockId(b.title))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }}
                    className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-slate-600 transition hover:border-slate-400 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  >
                    {b.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </article>
  )
}
