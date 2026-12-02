import { useCallback, useEffect, useState } from 'react'
import { Button, Card, EmptyState } from '../components/ui'

interface User { id: number; name: string; email: string }
interface Payload { status: boolean; message: string; users: User[] }

type State = { kind: 'loading' } | { kind: 'error'; msg: string } | { kind: 'ok'; data: Payload }

export default function JsonUsers() {
  const [state, setState] = useState<State>({ kind: 'loading' })

  const load = useCallback(async () => {
    setState({ kind: 'loading' })
    try {
      const res = await fetch('./data/users.json')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = (await res.json()) as Payload
      if (!data.status) throw new Error(data.message || 'Failed to load data')
      setState({ kind: 'ok', data })
    } catch (e) {
      setState({ kind: 'error', msg: e instanceof Error ? e.message : 'Failed to load data' })
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Source: <code>data/users.json</code>
          {state.kind === 'ok' && <> · {state.data.message}</>}
        </p>
        <Button variant="secondary" onClick={load} disabled={state.kind === 'loading'}>Reload</Button>
      </div>
      {state.kind === 'loading' && (
        <div className="grid gap-4 sm:grid-cols-3" aria-busy="true" aria-label="Loading users">
          {[0, 1, 2].map((i) => (
            <Card key={i} className="animate-pulse p-5">
              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="mt-4 h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
            </Card>
          ))}
        </div>
      )}
      {state.kind === 'error' && <EmptyState title="Failed to load data">{state.msg}</EmptyState>}
      {state.kind === 'ok' && (
        <ul className="grid gap-4 sm:grid-cols-3">
          {state.data.users.map((u) => (
            <li key={u.id}>
              <Card className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                  {u.name.split(' ').map((p) => p[0]).join('')}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{u.name}</h3>
                <a href={`mailto:${u.email}`} className="text-sm text-slate-500 hover:text-violet-600 dark:text-slate-400">{u.email}</a>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
