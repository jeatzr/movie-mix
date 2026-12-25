import { collection, deleteDoc, doc, getFirestore, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import type { TitleReference } from '../types/title'
import { titleKey } from '../types/title'
import { getFirebaseApp } from './firebase'

function watchlistCollection(uid: string) {
  return collection(getFirestore(getFirebaseApp()), 'users', uid, 'watchlist')
}

export function observeWatchlist(uid: string, onChange: (titles: TitleReference[]) => void, onError: (error: Error) => void) {
  return onSnapshot(watchlistCollection(uid), (snapshot) => {
    try {
      const titles = snapshot.docs.map((item) => {
        const data: Record<string, unknown> = item.data()
        if ((data.type !== 'movie' && data.type !== 'tv') ||
            typeof data.tmdbId !== 'number' || !Number.isSafeInteger(data.tmdbId) || data.tmdbId <= 0 ||
            item.id !== `${data.type}_${data.tmdbId}`) {
          throw new Error('La lista contiene datos no válidos.')
        }
        return { type: data.type, tmdbId: data.tmdbId } satisfies TitleReference
      })
      onChange(titles)
    } catch (error) {
      onError(error instanceof Error ? error : new Error('No se ha podido leer la lista.'))
    }
  }, onError)
}

export async function addToWatchlist(uid: string, title: TitleReference) {
  await setDoc(doc(watchlistCollection(uid), titleKey(title)), {
    tmdbId: title.tmdbId,
    type: title.type,
    date: serverTimestamp(),
  })
}

export async function removeFromWatchlist(uid: string, title: TitleReference) {
  await deleteDoc(doc(watchlistCollection(uid), titleKey(title)))
}
