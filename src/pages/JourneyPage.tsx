import { useEffect, useRef, useState } from 'react'
import { useStoredState } from '../lib/storage'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { Button, Card, Field, inputClass } from '../components/ui'
import { CheckIcon, PrintIcon } from '../components/Icons'

interface Journey {
  name: string
  section: string
  date: string
  expectations: string
  experience: string
  learned: string
}

const EMPTY: Journey = { name: '', section: '', date: '', expectations: '', experience: '', learned: '' }

const prompts: { key: 'expectations' | 'experience' | 'learned'; label: string; hint: string }[] = [
  { key: 'expectations', label: 'A. What were my expectations?', hint: 'What did you hope to learn or achieve before the training started?' },
  { key: 'experience', label: 'B. My experience in the actual JDVP training', hint: 'How did the days go? What was challenging or fun?' },
  { key: 'learned', label: 'C. What I’ve learned', hint: 'Skills, tools, habits and lessons you’ll take with you.' },
]

const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0)

export default function JourneyPage() {
  useDocumentTitle('My JDVP Journey')
  const [journey, setJourney] = useStoredState<Journey>('dl-journey', EMPTY)
  const [saved, setSaved] = useState(false)
  const initial = useRef(journey)

  useEffect(() => {
    if (journey === initial.current) return
    setSaved(true)
    const t = setTimeout(() => setSaved(false), 1500)
    return () => clearTimeout(t)
  }, [journey])

  const set = (k: keyof Journey) => (e: { target: { value: string } }) => setJourney((j) => ({ ...j, [k]: e.target.value }))

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">My JDVP Journey</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">A personal reflection. Your answers save automatically in this browser.</p>
        </div>
        <div className="flex items-center gap-3 print:hidden">
          <span className={`inline-flex items-center gap-1 text-sm text-emerald-600 transition-opacity dark:text-emerald-400 ${saved ? 'opacity-100' : 'opacity-0'}`} aria-live="polite">
            <CheckIcon width={14} height={14} /> Saved
          </span>
          <Button variant="secondary" onClick={() => window.print()}>
            <PrintIcon width={16} height={16} /> Print
          </Button>
        </div>
      </div>

      <Card className="mt-8 grid gap-4 p-6 sm:grid-cols-3">
        <Field label="Name" htmlFor="j-name">
          <input id="j-name" className={inputClass()} value={journey.name} onChange={set('name')} autoComplete="name" />
        </Field>
        <Field label="Section" htmlFor="j-section">
          <input id="j-section" className={inputClass()} value={journey.section} onChange={set('section')} />
        </Field>
        <Field label="Date" htmlFor="j-date">
          <input id="j-date" type="date" className={inputClass()} value={journey.date} onChange={set('date')} />
        </Field>
      </Card>

      <div className="mt-6 space-y-6">
        {prompts.map((p) => (
          <Card key={p.key} className="p-6">
            <Field label={p.label} htmlFor={`j-${p.key}`} hint={`${p.hint} · ${words(journey[p.key])} words`}>
              <textarea id={`j-${p.key}`} rows={6} className={`${inputClass()} resize-y leading-relaxed`} value={journey[p.key]} onChange={set(p.key)} placeholder="Write your answer…" />
            </Field>
          </Card>
        ))}
      </div>
    </div>
  )
}
