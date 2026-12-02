import { useEffect } from 'react'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Daily Lessons` : 'Daily Lessons'
  }, [title])
}
