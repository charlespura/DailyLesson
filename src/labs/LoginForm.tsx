import { useState, type FormEvent } from 'react'
import { Button, Field, inputClass } from '../components/ui'
import { cn } from '../lib/format'

export default function LoginForm() {
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [show, setShow] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!user || !pass) return setStatus({ ok: false, msg: 'Please fill in all fields.' })
    if (user === 'admin' && pass === '1234') setStatus({ ok: true, msg: 'Login successful!' })
    else setStatus({ ok: false, msg: 'Invalid username or password.' })
  }

  return (
    <div className="flex justify-center rounded-2xl bg-slate-950 px-4 py-14">
      <form onSubmit={onSubmit} noValidate className="w-full max-w-sm rounded-2xl bg-slate-900 p-8 text-white shadow-2xl ring-1 ring-slate-800">
        <h3 className="text-center text-2xl font-bold">Login</h3>
        <p className="mt-1 text-center text-sm text-slate-400">
          Demo: <code className="text-slate-200">admin</code> / <code className="text-slate-200">1234</code>
        </p>
        <div className="mt-6 space-y-4 [&_label]:text-slate-300">
          <Field label="Username" htmlFor="lg-user">
            <input id="lg-user" className={cn(inputClass(), '!border-slate-700 !bg-slate-800 !text-white')} value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" placeholder="Enter username" />
          </Field>
          <Field label="Password" htmlFor="lg-pass">
            <div className="relative">
              <input id="lg-pass" type={show ? 'text' : 'password'} className={cn(inputClass(), '!border-slate-700 !bg-slate-800 pr-16 !text-white')} value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="current-password" placeholder="Enter password" />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-slate-400 hover:text-white">
                {show ? 'Hide' : 'Show'}
              </button>
            </div>
          </Field>
        </div>
        <Button type="submit" className="mt-6 w-full">Login</Button>
        {status && (
          <p role="status" className={cn('mt-4 rounded-lg p-2.5 text-center text-sm', status.ok ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400')}>
            {status.msg}
          </p>
        )}
      </form>
    </div>
  )
}
