import { useEffect } from 'react'
import { useStoredState } from './storage'

type Theme = 'light' | 'dark'

const systemTheme: Theme =
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

export function useTheme() {
  const [theme, setTheme] = useStoredState<Theme>('dl-theme', systemTheme)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  return { theme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}
