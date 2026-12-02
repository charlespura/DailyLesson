import { Link } from 'react-router-dom'
import { buttonClass } from '../components/ui'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Not found')
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-indigo-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">This lesson may not be published yet.</p>
      <Link to="/" className={buttonClass('primary', 'mt-8')}>
        Back to lessons
      </Link>
    </div>
  )
}
