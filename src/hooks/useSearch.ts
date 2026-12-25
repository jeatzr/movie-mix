import { useEffect, useRef, useState } from 'react'
import { searchTitles } from '../services/tmdb'
import { titleKey } from '../types/title'
import type { Title } from '../types/title'

export function useSearch() {
  const [results, setResults] = useState<Title[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const request = useRef<AbortController | null>(null)

  useEffect(() => () => request.current?.abort(), [])

  async function load(searchQuery: string, nextPage: number) {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setLoading(true)
    setError(null)
    try {
      const response = await searchTitles(searchQuery, nextPage, controller.signal)
      if (!controller.signal.aborted) {
        setResults((current) => {
          if (nextPage === 1) return response.titles
          const previous = current ?? []
          const seen = new Set(previous.map(titleKey))
          return [...previous, ...response.titles.filter((title) => !seen.has(titleKey(title)))]
        })
        setPage(nextPage)
        setTotalPages(response.totalPages)
      }
    } catch (cause) {
      if (!controller.signal.aborted) {
        setError(cause instanceof Error ? cause.message : 'No se ha podido completar la búsqueda.')
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  function search(value: string) {
    const trimmed = value.trim()
    request.current?.abort()
    setResults(null)
    setPage(0)
    setTotalPages(0)
    if (!trimmed) {
      setLoading(false)
      setError('Escribe un título para buscar.')
      return
    }
    setQuery(trimmed)
    void load(trimmed, 1)
  }

  return { results, loading, error, search, hasMore: page > 0 && page < totalPages, loadMore: () => load(query, page + 1) }
}
