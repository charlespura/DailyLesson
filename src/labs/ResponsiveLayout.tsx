import { useState } from 'react'
import { cn } from '../lib/format'
import { Card } from '../components/ui'

const widths = [
  { label: 'Phone', px: 375 },
  { label: 'Tablet', px: 700 },
  { label: 'Desktop', px: 1000 },
]

export default function ResponsiveLayout() {
  const [w, setW] = useState(1000)
  const stacked = w <= 768
  const small = w <= 600
  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center gap-4 p-4">
        <div className="flex gap-2" role="group" aria-label="Preview width">
          {widths.map((d) => (
            <button
              key={d.label}
              type="button"
              aria-pressed={w === d.px}
              onClick={() => setW(d.px)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-sm font-medium transition',
                w === d.px ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300',
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
        <label className="flex flex-1 items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span className="shrink-0">Width</span>
          <input type="range" min={320} max={1000} value={w} onChange={(e) => setW(Number(e.target.value))} className="w-full accent-teal-600" />
          <span className="w-16 shrink-0 text-right font-mono tabular-nums">{w}px</span>
        </label>
      </Card>
      <div className="overflow-x-auto rounded-2xl bg-slate-200/60 p-4 dark:bg-slate-800/50">
        <div className="mx-auto rounded-xl bg-white p-5 shadow transition-all duration-300 dark:bg-slate-900" style={{ width: w, maxWidth: '100%' }}>
          <div className={cn('flex gap-2.5', stacked && 'flex-col')}>
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex-1 rounded-lg bg-slate-200 p-5 text-center font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Content {n}
              </div>
            ))}
          </div>
          <p className={cn('mt-4 text-center text-slate-600 dark:text-slate-300', small ? 'text-sm' : 'text-base')}>Example responsive text</p>
          <h3 className={cn('mt-2 text-center font-bold text-slate-900 dark:text-white', small ? 'text-sm' : 'text-2xl')}>Example responsive header</h3>
        </div>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Active rules: {stacked ? <code>@media (max-width: 768px)</code> : 'none'} {small && <>+ <code>@media (max-width: 600px)</code></>}
      </p>
    </div>
  )
}
