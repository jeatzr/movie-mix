import { useEffect, useState } from 'react'
import { observeSession, signInWithGoogle, signOutUser } from '../services/auth'
import type { User } from '../types/user'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      return observeSession(
        (currentUser) => {
          setUser(currentUser)
          setLoading(false)
        },
        () => {
          setError('No hemos podido comprobar tu sesión. Recarga la página para volver a intentarlo.')
          setLoading(false)
        },
      )
    } catch (cause) {
      let active = true
      queueMicrotask(() => {
        if (active) {
          setError(cause instanceof Error ? cause.message : 'No hemos podido conectar con Firebase.')
          setLoading(false)
        }
      })
      return () => { active = false }
    }
  }, [])

  async function execute(action: () => Promise<void>, message: string) {
    setProcessing(true)
    setError(null)
    try {
      await action()
    } catch {
      setError(message)
    } finally {
      setProcessing(false)
    }
  }

  return {
    user,
    loading,
    processing,
    error,
    signIn: () => execute(signInWithGoogle, 'No se ha podido iniciar sesión. Comprueba la configuración o inténtalo de nuevo.'),
    signOut: () => execute(signOutUser, 'No se ha podido cerrar sesión. Inténtalo de nuevo.'),
  }
}
