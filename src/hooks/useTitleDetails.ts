import { useEffect, useState } from 'react'
import { getTitle } from '../services/tmdb'
import type { Title, TitleReference } from '../types/title'
import { titleKey } from '../types/title'

type TitleResult = { reference: TitleReference, title: Title | null }

export function useTitleDetails(references: TitleReference[]) {
  const key = references.map(titleKey).join(',')
  const [state, setState] = useState<{ key: string, results: TitleResult[] } | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    Promise.all(references.map(async (reference) => {
      try {
        return { reference, title: await getTitle(reference, controller.signal) }
      } catch {
        return { reference, title: null }
      }
    })).then((results) => {
      if (!controller.signal.aborted) setState({ key, results })
    })
    return () => controller.abort()
  }, [key, references])

  return state?.key === key ? state.results : null
}
