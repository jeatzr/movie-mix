import type { Title, TitleReference, TitleType } from '../types/title'

type TmdbTitle = {
  id: number
  title?: unknown
  name?: unknown
  poster_path: string | null
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isTmdbTitle(value: unknown): value is TmdbTitle {
  return isRecord(value) && typeof value.id === 'number' && Number.isSafeInteger(value.id) &&
    value.id > 0 && (value.poster_path === null || typeof value.poster_path === 'string')
}

function mapTitle(value: unknown, type: TitleType): Title {
  if (!isTmdbTitle(value)) {
    throw new Error('La respuesta de TMDB no es válida.')
  }
  const title = type === 'movie' ? value.title : value.name
  if (typeof title !== 'string' || !title.trim()) {
    throw new Error('La respuesta de TMDB no contiene un título válido.')
  }
  return { tmdbId: value.id, type, title, poster: value.poster_path }
}

async function request(path: string, params: URLSearchParams, signal?: AbortSignal): Promise<unknown> {
  const token = import.meta.env.VITE_TMDB_TOKEN
  if (!token) {
    throw new Error('Falta el token de TMDB. Revisa la configuración de la aplicación.')
  }
  params.set('language', 'es-ES')
  const response = await fetch(`https://api.themoviedb.org/3/${path}?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  })
  if (!response.ok) {
    throw new Error(`TMDB ha respondido con un error (${response.status}).`)
  }
  return response.json() as Promise<unknown>
}

export async function searchTitles(query: string, page: number, signal?: AbortSignal): Promise<{ titles: Title[], totalPages: number }> {
  const data = await request('search/multi', new URLSearchParams({ query, page: String(page) }), signal)
  if (!isRecord(data) || !Array.isArray(data.results) ||
      typeof data.total_pages !== 'number' || !Number.isInteger(data.total_pages) || data.total_pages < 0) {
    throw new Error('La respuesta de TMDB no es válida.')
  }
  const titles = data.results.flatMap((result: unknown) => {
    if (!isRecord(result) || (result.media_type !== 'movie' && result.media_type !== 'tv')) {
      return []
    }
    return [mapTitle(result, result.media_type)]
  })
  return { titles, totalPages: Math.min(data.total_pages, 500) }
}

export async function getTitle(reference: TitleReference, signal?: AbortSignal): Promise<Title> {
  const data = await request(`${reference.type}/${reference.tmdbId}`, new URLSearchParams(), signal)
  return mapTitle(data, reference.type)
}
