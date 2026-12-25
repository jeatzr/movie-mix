import { Button } from '../../atoms/Button/Button'
import type { Title, TitleReference } from '../../../types/title'
import './TitleCard.css'

type TitleCardProps = {
  reference: TitleReference
  title: Title | null
  saved?: boolean
  pending: boolean
  disabled?: boolean
  onAction: (title: TitleReference) => void
  action: 'add' | 'remove'
}

export function TitleCard({ reference, title, saved = false, pending, disabled = false, onAction, action }: TitleCardProps) {
  const name = title?.title ?? `Título no disponible (${reference.tmdbId})`
  return (
    <article className="title-card">
      <div className="title-card__poster">
        {title?.poster ? (
          <img src={`https://image.tmdb.org/t/p/w342${title.poster}`} alt="" loading="lazy" />
        ) : (
          <span>Sin cartel</span>
        )}
      </div>
      <div className="title-card__body">
        <p className="title-card__type">{reference.type === 'movie' ? 'PELÍCULA' : 'SERIE'}</p>
        <h3 className="title-card__title">{name}</h3>
        {!title && <p className="title-card__error">No se han podido cargar los datos de TMDB.</p>}
        <Button
          variant={saved || action === 'remove' ? 'secondary' : 'primary'}
          onClick={() => onAction(reference)}
          disabled={pending || disabled || (action === 'add' && saved)}
        >
          {pending ? 'Guardando...' : action === 'remove' ? 'Quitar de mi lista' : saved ? 'En mi lista ✓' : '+ Añadir a mi lista'}
        </Button>
      </div>
    </article>
  )
}
