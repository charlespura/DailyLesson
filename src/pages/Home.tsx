import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lessons, upcoming } from '../data/lessons'
import { getLab } from '../data/labs'
import { accents } from '../data/accents'
import { useProgress } from '../lib/progress'
import { cn, formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { ArrowRightIcon, CheckIcon, LockIcon, SearchIcon, XIcon } from '../components/Icons'
import { Card, EmptyState, ProgressBar, buttonClass } from '../components/ui'

type Filter = 'all' | 'available' | 'completed' | 'upcoming'
const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'available', label: 'Available' },
  { id: 'completed', label: 'Completed' },
  { id: 'upcoming', label: 'Upcoming' },
]

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export default function Home() {
  useDocumentTitle()
  const { progress, isCompleted } = useProgress()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const totalDays = lessons.length + upcoming.length
  const completedCount = lessons.filter((l) => isCompleted(l.day)).length
  const quizRecords = Object.values(progress.quizzes)
  const avg = quizRecords.length
    ? Math.round((quizRecords.reduce((s, r) => s + r.best / r.total, 0) / quizRecords.length) * 100)
    : null
  const next = lessons.find((l) => !isCompleted(l.day))

  const q = query.trim().toLowerCase()
  const match = (s: string) => !q || s.toLowerCase().includes(q)

  const shownLessons = lessons.filter((l) => {
    if (filter === 'upcoming') return false
    if (filter === 'completed' && !isCompleted(l.day)) return false
    if (filter === 'available' && isCompleted(l.day)) return false
    return match(`day ${l.day} ${l.title} ${l.summary}`)
  })
  const shownUpcoming = filter === 'all' || filter === 'upcoming' ? upcoming.filter((u) => match(`day ${u.day} ${u.title}`)) : []
  const nothing = shownLessons.length === 0 && shownUpcoming.length === 0

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-8 text-white shadow-xl sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-sm font-medium text-indigo-100">{greeting()} 👋</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Your Learning Journey</h1>
            <p className="mt-3 max-w-xl text-indigo-100">
              A daily log of software development lessons — read the notes, test yourself with a quiz, and try the hands-on labs.
            </p>
            {next ? (
              <Link to={`/lessons/${next.slug}`} className={buttonClass('secondary', 'mt-6 border-transparent !bg-white !text-indigo-700 hover:!bg-indigo-50')}>
                {completedCount === 0 ? 'Start' : 'Continue'} with Day {next.day}: {next.title}
                <ArrowRightIcon width={16} height={16} />
              </Link>
            ) : (
              <p className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold">
                <CheckIcon width={16} height={16} /> All available lessons completed — great work!
              </p>
            )}
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {[
              { label: 'Completed', value: `${completedCount}/${lessons.length}` },
              { label: 'Quizzes taken', value: quizRecords.length },
              { label: 'Avg. best', value: avg === null ? '—' : `${avg}%` },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <dt className="text-xs text-indigo-100">{s.label}</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums">{s.value}</dd>
              </div>
            ))}
            <div className="col-span-3">
              <div className="mb-1.5 flex justify-between text-xs text-indigo-100">
                <span>Course progress</span>
                <span>
                  {completedCount} of {totalDays} days
                </span>
              </div>
              <ProgressBar value={completedCount / totalDays} className="bg-white/20 dark:bg-white/20" barClass="bg-white" />
            </div>
          </dl>
        </div>
      </section>

      {/* Toolbar */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter lessons">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                filter === f.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative sm:w-72">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" width={18} height={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons…"
            aria-label="Search lessons"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-sm shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <XIcon width={16} height={16} />
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-6">
        {nothing ? (
          <EmptyState title="No lessons match">
            Try a different search or{' '}
            <button
              type="button"
              className="font-semibold text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-400"
              onClick={() => {
                setQuery('')
                setFilter('all')
              }}
            >
              clear filters
            </button>
            .
          </EmptyState>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shownLessons.map((l) => {
              const a = accents[l.accent]
              const done = isCompleted(l.day)
              const rec = progress.quizzes[l.slug]
              return (
                <li key={l.slug}>
                  <Link
                    to={`/lessons/${l.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span aria-hidden className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', a.gradient)} />
                    <div className="flex items-center justify-between">
                      <span className={cn('text-sm font-bold uppercase tracking-wide', a.text)}>Day {l.day}</span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                          <CheckIcon width={12} height={12} /> Completed
                        </span>
                      ) : (
                        <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', a.soft)}>Available</span>
                      )}
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">{l.title}</h2>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600 dark:text-slate-400">{l.summary}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <span>{l.date ? formatDate(l.date) : 'Lesson notes'}</span>
                      <span>{rec ? `Quiz best ${rec.best}/${rec.total}` : l.quiz ? `${l.quiz.questions.length}-question quiz` : ''}</span>
                    </div>
                  </Link>
                </li>
              )
            })}
            {shownUpcoming.map((u) => (
              <li key={u.day}>
                <Card className="flex h-full flex-col border-dashed bg-slate-50/50 p-6 shadow-none dark:bg-slate-900/40">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold uppercase tracking-wide text-slate-400">Day {u.day}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      <LockIcon width={12} height={12} /> Coming soon
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-slate-500 dark:text-slate-400">{u.title}</h2>
                  {u.labs && (
                    <div className="mt-auto pt-4">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Related labs</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {u.labs.map((slug) => {
                          const lab = getLab(slug)
                          return lab ? (
                            <Link
                              key={slug}
                              to={`/labs/${slug}`}
                              className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-indigo-600 ring-1 ring-slate-200 transition hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-400 dark:ring-slate-700 dark:hover:bg-slate-800"
                            >
                              {lab.title}
                            </Link>
                          ) : null
                        })}
                      </div>
                    </div>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
