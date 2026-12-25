import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import type { User as FirebaseUser } from 'firebase/auth'
import type { User } from '../types/user'
import { getFirebaseAuth } from './firebase'

function mapUser(user: FirebaseUser): User {
  return { uid: user.uid, name: user.displayName, email: user.email }
}

export function observeSession(
  onChange: (user: User | null) => void,
  onError: (error: Error) => void,
) {
  return onAuthStateChanged(
    getFirebaseAuth(),
    (user) => onChange(user ? mapUser(user) : null),
    onError,
  )
}

export async function signInWithGoogle() {
  await signInWithPopup(getFirebaseAuth(), new GoogleAuthProvider())
}

export async function signOutUser() {
  await signOut(getFirebaseAuth())
}
