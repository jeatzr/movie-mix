import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'

export function getFirebaseApp() {
  const { VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_APP_ID } = import.meta.env

  if (!VITE_FIREBASE_API_KEY || !VITE_FIREBASE_AUTH_DOMAIN || !VITE_FIREBASE_PROJECT_ID || !VITE_FIREBASE_APP_ID) {
    throw new Error('Falta la configuración de Firebase. Revisa las variables de entorno.')
  }

  return getApps()[0] ?? initializeApp({
    apiKey: VITE_FIREBASE_API_KEY,
    authDomain: VITE_FIREBASE_AUTH_DOMAIN,
    projectId: VITE_FIREBASE_PROJECT_ID,
    appId: VITE_FIREBASE_APP_ID,
  })

}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp())
}
