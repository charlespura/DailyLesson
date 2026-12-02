import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import { useParams } from 'react-router-dom'
import { getLab } from '../data/labs'
import { accents } from '../data/accents'
import { BackLink } from '../components/ui'
import { cn, formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import NotFound from './NotFound'

const components: Record<string, LazyExoticComponent<ComponentType>> = {
  'contact-form': lazy(() => import('../labs/ContactForm')),
  'js-function': lazy(() => import('../labs/JsFunction')),
  'responsive-layout': lazy(() => import('../labs/ResponsiveLayout')),
  login: lazy(() => import('../labs/LoginForm')),
  'json-users': lazy(() => import('../labs/JsonUsers')),
  'palengke-kiosk': lazy(() => import('../labs/PalengkeKiosk')),
}

export default function LabPage() {
  const { slug = '' } = useParams()
  const lab = getLab(slug)
  const Demo = components[slug]
  useDocumentTitle(lab?.title ?? 'Not found')
  if (!lab || !Demo) return <NotFound />
  const a = accents[lab.accent]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <BackLink to="/labs">All labs</BackLink>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className={cn('rounded-full px-3 py-1 font-semibold', a.soft)}>{lab.topic}</span>
        {lab.date && <span className="text-slate-500 dark:text-slate-400">{formatDate(lab.date, { month: 'long', day: 'numeric', year: 'numeric' })}</span>}
      </div>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{lab.title}</h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">{lab.description}</p>
      <div className="mt-8">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />}>
          <Demo />
        </Suspense>
      </div>
    </div>
  )
}
