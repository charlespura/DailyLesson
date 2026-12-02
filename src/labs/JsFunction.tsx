import { useState } from 'react'
import { Button, Card } from '../components/ui'

const code = `function sayHello() {
  document.getElementById("message").innerText =
    "Hello! You just ran a JavaScript function 🎉";
}`

export default function JsFunction() {
  const [count, setCount] = useState(0)
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="flex flex-col items-center justify-center p-10 text-center">
        <p className="text-slate-600 dark:text-slate-300">Click the button to run a JavaScript function:</p>
        <Button className="mt-5 px-6 py-3 text-base" onClick={() => setCount((c) => c + 1)}>Click me</Button>
        <p className="mt-6 min-h-12 text-lg font-semibold text-slate-900 dark:text-white" aria-live="polite">
          {count > 0 && (
            <>
              Hello! You just ran a JavaScript function 🎉
              <span className="mt-1 block text-sm font-normal text-slate-500">Ran {count} time{count === 1 ? '' : 's'}</span>
            </>
          )}
        </p>
      </Card>
      <Card className="overflow-hidden bg-slate-900 dark:bg-slate-900">
        <p className="border-b border-slate-800 px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-400">script.js</p>
        <pre className="overflow-x-auto p-5 text-sm leading-relaxed text-emerald-300"><code>{code}</code></pre>
      </Card>
    </div>
  )
}
