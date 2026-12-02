import { useId, useState } from 'react'
import type { Accent, Block } from '../data/types'
import { accents } from '../data/accents'
import { cn } from '../lib/format'
import { AlertIcon, ArrowRightIcon, CheckIcon, ChevronDownIcon, CopyIcon } from './Icons'
import { Card } from './ui'

function SectionTitle({ children, id }: { children: string; id: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
      {children}
    </h2>
  )
}

export const blockId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function Accordion({ items, accent }: { items: { title: string; summary?: string; body: string }[]; accent: Accent }) {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${base}-${i}`
        return (
          <Card key={item.title} className={cn('overflow-hidden transition', isOpen && 'shadow-md')}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-start justify-between gap-3 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
            >
              <span>
                <span className="block font-semibold text-slate-900 dark:text-white">{item.title}</span>
                {item.summary && <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">{item.summary}</span>}
              </span>
              <ChevronDownIcon className={cn('mt-0.5 shrink-0 text-slate-400 transition-transform', isOpen && 'rotate-180')} />
            </button>
            <div
              id={panelId}
              className={cn('grid transition-[grid-template-rows] duration-300', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
            >
              <div className="overflow-hidden">
                <p className={cn('mx-5 mb-5 rounded-xl p-3 text-sm leading-relaxed', accents[accent].soft)}>{item.body}</p>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

function CommandCard({ cmd, body }: { cmd: string; body: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cmd)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <div className="group rounded-2xl bg-slate-900 p-5 text-slate-100 shadow-sm ring-1 ring-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <code className="font-mono text-sm text-emerald-300">
          <span className="select-none text-slate-500">$ </span>
          {cmd}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${cmd}`}
          className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {copied ? <CheckIcon width={16} height={16} className="text-emerald-400" /> : <CopyIcon width={16} height={16} />}
        </button>
      </div>
      <p className="mt-2 text-sm text-slate-400">{body}</p>
    </div>
  )
}

export function BlockView({ block, accent }: { block: Block; accent: Accent }) {
  const a = accents[accent]
  const id = blockId(block.title)

  switch (block.type) {
    case 'text':
      return (
        <section aria-labelledby={id}>
          <Card className="p-6 sm:p-8">
            <SectionTitle id={id}>{block.title}</SectionTitle>
            <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{block.body}</p>
            {block.bullets && (
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {block.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                    <CheckIcon width={18} height={18} className={cn('mt-0.5 shrink-0', a.text)} />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>
      )

    case 'cards':
      return (
        <section aria-labelledby={id} className="space-y-4">
          <SectionTitle id={id}>{block.title}</SectionTitle>
          <div className={cn('grid gap-4 sm:grid-cols-2', block.items.length % 3 === 0 && 'lg:grid-cols-3')}>
            {block.items.map((item) => (
              <Card key={item.title} className="p-6 transition hover:-translate-y-0.5 hover:shadow-md">
                {item.label && <span className={cn('text-xs font-semibold uppercase tracking-wide', a.text)}>{item.label}</span>}
                <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{item.body}</p>
                {item.example && (
                  <p className={cn('mt-4 rounded-xl p-3 text-sm', a.soft)}>
                    <strong>Example:</strong> {item.example}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </section>
      )

    case 'accordion':
      return (
        <section aria-labelledby={id} className="space-y-4">
          <div>
            <SectionTitle id={id}>{block.title}</SectionTitle>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Tap a card to expand it.</p>
          </div>
          <Accordion items={block.items} accent={accent} />
        </section>
      )

    case 'steps':
      return (
        <section aria-labelledby={id} className="space-y-4">
          <SectionTitle id={id}>{block.title}</SectionTitle>
          <ol className="relative space-y-3">
            {block.items.map((item, i) => (
              <li key={item.title} className="relative flex gap-4">
                <div className="flex flex-col items-center">
                  <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm', a.bg)}>
                    {i + 1}
                  </span>
                  {i < block.items.length - 1 && <span className="mt-1 w-px flex-1 bg-slate-200 dark:bg-slate-800" aria-hidden />}
                </div>
                <Card className="mb-1 flex-1 px-5 py-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  {item.body && <p className="mt-1 text-slate-600 dark:text-slate-400">{item.body}</p>}
                </Card>
              </li>
            ))}
          </ol>
        </section>
      )

    case 'checklist': {
      const warn = block.tone === 'warn'
      return (
        <section aria-labelledby={id}>
          <Card
            className={cn(
              'h-full p-6',
              warn ? 'border-amber-200 bg-amber-50/60 dark:border-amber-500/20 dark:bg-amber-500/5' : 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-500/20 dark:bg-emerald-500/5',
            )}
          >
            <SectionTitle id={id}>{block.title}</SectionTitle>
            <ul className="mt-4 space-y-2.5">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                  {warn ? (
                    <AlertIcon width={18} height={18} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </section>
      )
    }

    case 'flow':
      return (
        <section aria-labelledby={id} className="space-y-4">
          <SectionTitle id={id}>{block.title}</SectionTitle>
          <Card className="p-6 sm:p-8">
            <p className="text-center font-medium text-slate-600 dark:text-slate-300">{block.caption}</p>
            <ol className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
              {block.steps.map((s, i) => (
                <li key={s} className="flex flex-col items-center gap-3 sm:flex-row">
                  <span className={cn('w-full rounded-xl px-4 py-3 text-center text-sm font-semibold sm:w-auto', a.soft)}>{s}</span>
                  {i < block.steps.length - 1 && <ArrowRightIcon className="rotate-90 text-slate-400 sm:rotate-0" aria-hidden />}
                </li>
              ))}
            </ol>
          </Card>
        </section>
      )

    case 'commands':
      return (
        <section aria-labelledby={id} className="space-y-4">
          <SectionTitle id={id}>{block.title}</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {block.items.map((c) => (
              <CommandCard key={c.cmd} {...c} />
            ))}
          </div>
        </section>
      )
  }
}
