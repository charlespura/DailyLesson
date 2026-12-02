import { useState, type FormEvent } from 'react'
import { Button, Card, Field, inputClass } from '../components/ui'
import { CheckIcon } from '../components/Icons'

interface Values { name: string; email: string; message: string }
const empty: Values = { name: '', email: '', message: '' }

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'That email doesn’t look right.'
  if (!v.message.trim()) e.message = 'Please write a message.'
  return e
}

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState(false)
  const [submitted, setSubmitted] = useState<Values | null>(null)
  const errors = touched ? validate(values) : {}

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (Object.keys(validate(values)).length) return
    setSubmitted(values)
    setValues(empty)
    setTouched(false)
  }

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }))

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="p-6">
        <form noValidate onSubmit={onSubmit} className="space-y-4">
          <Field label="Name" htmlFor="cf-name" error={errors.name}>
            <input id="cf-name" className={inputClass(!!errors.name)} value={values.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
          </Field>
          <Field label="Email" htmlFor="cf-email" error={errors.email}>
            <input id="cf-email" type="email" className={inputClass(!!errors.email)} value={values.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
          </Field>
          <Field label="Message" htmlFor="cf-message" error={errors.message} hint={`${values.message.length}/500`}>
            <textarea id="cf-message" rows={4} maxLength={500} className={inputClass(!!errors.message)} value={values.message} onChange={set('message')} aria-invalid={!!errors.message} />
          </Field>
          <Button type="submit" className="w-full">Submit</Button>
        </form>
      </Card>

      <div className="space-y-6">
        <Card className="p-6" aria-live="polite">
          <h3 className="font-semibold text-slate-900 dark:text-white">Submitted info</h3>
          {submitted ? (
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-2.5 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckIcon width={16} height={16} /> Thanks! Your message was received.
              </div>
              {(['name', 'email', 'message'] as const).map((k) => (
                <div key={k}>
                  <dt className="font-medium capitalize text-slate-500">{k}</dt>
                  <dd className="mt-0.5 whitespace-pre-wrap break-words text-slate-900 dark:text-slate-100">{submitted[k]}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Fill in the form and press Submit — your details will appear here.</p>
          )}
        </Card>
        <Card className="overflow-hidden">
          <img src="./images/activity-preview.png" alt="Activity image preview" className="w-full" loading="lazy" />
          <p className="p-4 text-sm text-slate-500 dark:text-slate-400">Image preview from the Jan 6 activity.</p>
        </Card>
      </div>
    </div>
  )
}
