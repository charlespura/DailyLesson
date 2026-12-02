import { Link } from 'react-router-dom'
import { labs } from '../data/labs'
import { accents } from '../data/accents'
import { cn, formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { ArrowRightIcon } from '../components/Icons'

export default function LabsPage() {
  useDocumentTitle('Labs')
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Hands-on Labs</h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        Class activities rebuilt as interactive demos — forms, validation, responsive layouts, JSON and a full CRUD app. Everything runs in your browser.
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab) => {
          const a = accents[lab.accent]
          return (
            <li key={lab.slug}>
              <Link
                to={`/labs/${lab.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', a.soft)}>{lab.topic}</span>
                  {lab.date && <span className="text-xs text-slate-500 dark:text-slate-400">{formatDate(lab.date, { month: 'short', day: 'numeric' })}</span>}
                </div>
                <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{lab.title}</h2>
                <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{lab.description}</p>
                <span className={cn('mt-5 inline-flex items-center gap-1 text-sm font-semibold', a.text)}>
                  Open lab <ArrowRightIcon width={16} height={16} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
