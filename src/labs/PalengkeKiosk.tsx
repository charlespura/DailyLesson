import { useState, type FormEvent } from 'react'
import { Button, Card, EmptyState, Field, inputClass } from '../components/ui'
import { PencilIcon, SearchIcon, TrashIcon } from '../components/Icons'
import { useStoredState } from '../lib/storage'
import { cn } from '../lib/format'

interface Product {
  id: number
  product_name: string
  category: string
  price: number
  stock: number
  created_at: string
}

const SEED: Product[] = [
  { id: 1, product_name: 'Galunggong', category: 'Fish', price: 180, stock: 25, created_at: '2026-01-10T08:00:00Z' },
  { id: 2, product_name: 'Kangkong', category: 'Vegetables', price: 15, stock: 40, created_at: '2026-01-10T08:05:00Z' },
  { id: 3, product_name: 'Calamansi (1/4 kg)', category: 'Fruits', price: 30, stock: 4, created_at: '2026-01-10T08:10:00Z' },
]

interface Draft { product_name: string; category: string; price: string; stock: string }
const blank: Draft = { product_name: '', category: '', price: '', stock: '' }
const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })

function validate(d: Draft) {
  const e: Partial<Record<keyof Draft, string>> = {}
  if (!d.product_name.trim()) e.product_name = 'Required'
  if (!d.category.trim()) e.category = 'Required'
  if (d.price === '' || Number(d.price) < 0) e.price = 'Enter a valid price'
  if (d.stock === '' || !Number.isInteger(Number(d.stock)) || Number(d.stock) < 0) e.stock = 'Enter a whole number'
  return e
}

export default function PalengkeKiosk() {
  const [products, setProducts] = useStoredState<Product[]>('dl-palengke', SEED)
  const [draft, setDraft] = useState<Draft>(blank)
  const [editing, setEditing] = useState<number | null>(null)
  const [touched, setTouched] = useState(false)
  const [query, setQuery] = useState('')
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const errors = touched ? validate(draft) : {}
  const flash = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (Object.keys(validate(draft)).length) return
    const data = {
      product_name: draft.product_name.trim(),
      category: draft.category.trim(),
      price: Number(draft.price),
      stock: Number(draft.stock),
    }
    if (editing !== null) {
      setProducts((ps) => ps.map((p) => (p.id === editing ? { ...p, ...data } : p)))
      flash('Product updated successfully!')
    } else {
      setProducts((ps) => [...ps, { id: Math.max(0, ...ps.map((p) => p.id)) + 1, created_at: new Date().toISOString(), ...data }])
      flash('Product added successfully!')
    }
    cancel()
  }

  const startEdit = (p: Product) => {
    setEditing(p.id)
    setTouched(false)
    setDraft({ product_name: p.product_name, category: p.category, price: String(p.price), stock: String(p.stock) })
    document.getElementById('pk-name')?.focus()
  }

  const cancel = () => {
    setEditing(null)
    setDraft(blank)
    setTouched(false)
  }

  const remove = (id: number) => {
    setProducts((ps) => ps.filter((p) => p.id !== id))
    setConfirmId(null)
    if (editing === id) cancel()
    flash('Product deleted.')
  }

  const q = query.trim().toLowerCase()
  const shown = products.filter((p) => !q || `${p.product_name} ${p.category}`.toLowerCase().includes(q))
  const inventoryValue = products.reduce((s, p) => s + p.price * p.stock, 0)
  const set = (k: keyof Draft) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [k]: e.target.value }))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Products', value: products.length },
          { label: 'Units in stock', value: products.reduce((s, p) => s + p.stock, 0) },
          { label: 'Inventory value', value: peso.format(inventoryValue) },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
            <p className="mt-1 truncate text-lg font-bold tabular-nums text-slate-900 sm:text-2xl dark:text-white">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className={cn('h-fit overflow-hidden', editing !== null && 'ring-2 ring-amber-400')}>
          <div className={cn('px-5 py-3 font-semibold text-white', editing !== null ? 'bg-amber-500' : 'bg-emerald-600')}>
            {editing !== null ? 'Edit product' : 'Add product'}
          </div>
          <form onSubmit={onSubmit} noValidate className="space-y-4 p-5">
            <Field label="Product name" htmlFor="pk-name" error={errors.product_name}>
              <input id="pk-name" className={inputClass(!!errors.product_name)} value={draft.product_name} onChange={set('product_name')} />
            </Field>
            <Field label="Category" htmlFor="pk-cat" error={errors.category}>
              <input id="pk-cat" list="pk-categories" className={inputClass(!!errors.category)} value={draft.category} onChange={set('category')} />
              <datalist id="pk-categories">
                {[...new Set(products.map((p) => p.category))].map((c) => <option key={c} value={c} />)}
              </datalist>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price (₱)" htmlFor="pk-price" error={errors.price}>
                <input id="pk-price" type="number" inputMode="decimal" step="0.01" min="0" className={inputClass(!!errors.price)} value={draft.price} onChange={set('price')} />
              </Field>
              <Field label="Stock" htmlFor="pk-stock" error={errors.stock}>
                <input id="pk-stock" type="number" inputMode="numeric" min="0" className={inputClass(!!errors.stock)} value={draft.stock} onChange={set('stock')} />
              </Field>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className={cn('flex-1', editing !== null ? '!bg-amber-500 hover:!bg-amber-600' : '!bg-emerald-600 hover:!bg-emerald-700')}>
                {editing !== null ? 'Update' : 'Save'}
              </Button>
              {editing !== null && <Button variant="secondary" onClick={cancel}>Cancel</Button>}
            </div>
          </form>
        </Card>

        <Card className="min-w-0 overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <h3 className="font-semibold text-slate-900 dark:text-white">Product list</h3>
            <div className="relative sm:w-64">
              <SearchIcon width={16} height={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="search" placeholder="Search products…" aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} className={cn(inputClass(), 'py-2 pl-9')} />
            </div>
          </div>
          {shown.length === 0 ? (
            <div className="p-6">
              <EmptyState title={products.length ? 'No products match your search' : 'No products yet'}>
                {products.length ? 'Try another keyword.' : 'Add your first product using the form.'}
              </EmptyState>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
                  <tr>
                    <th scope="col" className="px-4 py-3">Product</th>
                    <th scope="col" className="px-4 py-3">Category</th>
                    <th scope="col" className="px-4 py-3 text-right">Price</th>
                    <th scope="col" className="px-4 py-3 text-right">Stock</th>
                    <th scope="col" className="px-4 py-3 text-right"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {shown.map((p) => (
                    <tr key={p.id} className={cn('transition hover:bg-slate-50 dark:hover:bg-slate-800/40', editing === p.id && 'bg-amber-50 dark:bg-amber-500/10')}>
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{p.product_name}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{p.category}</span>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">{peso.format(p.price)}</td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        <span className={cn(p.stock <= 5 && 'font-semibold text-rose-600 dark:text-rose-400')}>{p.stock}</span>
                        {p.stock <= 5 && <span className="ml-1.5 text-xs text-rose-500">low</span>}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        {confirmId === p.id ? (
                          <span className="inline-flex items-center gap-2">
                            <span className="text-xs text-slate-500">Delete?</span>
                            <button type="button" onClick={() => remove(p.id)} className="rounded-md bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700">Yes</button>
                            <button type="button" onClick={() => setConfirmId(null)} className="rounded-md px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">No</button>
                          </span>
                        ) : (
                          <span className="inline-flex gap-1">
                            <button type="button" onClick={() => startEdit(p)} aria-label={`Edit ${p.product_name}`} title="Edit" className="rounded-md p-1.5 text-slate-500 hover:bg-amber-50 hover:text-amber-600 dark:hover:bg-amber-500/10">
                              <PencilIcon width={16} height={16} />
                            </button>
                            <button type="button" onClick={() => setConfirmId(p.id)} aria-label={`Delete ${p.product_name}`} title="Delete" className="rounded-md p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10">
                              <TrashIcon width={16} height={16} />
                            </button>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {toast && <div className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg dark:bg-white dark:text-slate-900">{toast}</div>}
      </div>
    </div>
  )
}
