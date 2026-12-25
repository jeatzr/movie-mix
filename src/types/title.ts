export type TitleType = 'movie' | 'tv'

export type TitleReference = {
  tmdbId: number
  type: TitleType
}

export type Title = TitleReference & {
  title: string
  poster: string | null
}

export function titleKey(title: TitleReference): string {
  return `${title.type}_${title.tmdbId}`
}
