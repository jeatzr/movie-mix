import { useEffect, useState } from 'react'
import { addToWatchlist, observeWatchlist, removeFromWatchlist } from '../services/watchlist'
import type { TitleReference } from '../types/title'
import { titleKey } from '../types/title'

export function useWatchlist(uid: string) {
  const [titles, setTitles] = useState<TitleReference[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const [pending, setPending] = useState<string[]>([])

  useEffect(() => {
    let active = true
    const handleError = () => {
      setError('No se ha podido cargar tu lista. Comprueba los permisos de Firestore y recarga la página.')
      setLoading(false)
    }
    try {
      const unsubscribe = observeWatchlist(uid, (items) => {
        setTitles(items)
        setError(null)
        setLoading(false)
      }, handleError)
      return () => { active = false; unsubscribe() }
    } catch {
      queueMicrotask(() => { if (active) handleError() })
      return () => { active = false }
    }
  }, [uid])

  async function update(title: TitleReference, action: (uid: string, title: TitleReference) => Promise<void>) {
    const key = titleKey(title)
    setPending((current) => [...current, key])
    setActionError(null)
    try {
      await action(uid, title)
    } catch {
      setActionError('No se ha podido actualizar tu lista. Comprueba la conexión y los permisos de Firestore.')
    } finally {
      setPending((current) => current.filter((item) => item !== key))
    }
  }

  return {
    titles,
    loading,
    error,
    actionError,
    pending,
    add: (title: TitleReference) => update(title, addToWatchlist),
    remove: (title: TitleReference) => update(title, removeFromWatchlist),
  }
}
