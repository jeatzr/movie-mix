import { Link, useOutletContext } from 'react-router'
import { TitleCard } from '../../components/molecules/TitleCard/TitleCard'
import { TmdbCredit } from '../../components/molecules/TmdbCredit/TmdbCredit'
import { useTitleDetails } from '../../hooks/useTitleDetails'
import { useWatchlist } from '../../hooks/useWatchlist'
import { titleKey } from '../../types/title'
import type { User } from '../../types/user'
import '../titles.css'

export function WatchlistPage() {
  const { user } = useOutletContext<{ user: User }>()
  const watchlist = useWatchlist(user.uid)
  const results = useTitleDetails(watchlist.titles)

  return (
    <section className="titles-page">
      <p className="titles-page__eyebrow">GUARDADO PARA DESPUÉS</p>
      <h1 className="titles-page__heading">Mi lista<span className="titles-page__accent">.</span></h1>
      <p className="titles-page__description">Todas las historias que no quieres perder de vista.</p>
      {watchlist.loading && <p className="titles-page__message" role="status">Cargando tu lista...</p>}
      {watchlist.error && <p className="titles-page__error" role="alert">{watchlist.error}</p>}
      {watchlist.actionError && <p className="titles-page__error" role="alert">{watchlist.actionError}</p>}
      {results?.some((result) => !result.title) && <p className="titles-page__error" role="alert">No se han podido cargar algunos títulos de TMDB. Comprueba el token y la conexión.</p>}
      {!watchlist.loading && !watchlist.error && watchlist.titles.length === 0 && (
        <p className="titles-page__message">Tu lista está vacía. <Link to="/">Busca una película o serie</Link> para empezar.</p>
      )}
      {!watchlist.loading && !watchlist.error && watchlist.titles.length > 0 && (
        !results ? <p className="titles-page__message" role="status">Cargando títulos...</p> : (
          <div className="titles-page__grid">
            {results.filter(({ reference }) => watchlist.titles.some((item) => titleKey(item) === titleKey(reference))).map(({ reference, title }) => (
              <TitleCard key={titleKey(reference)} reference={reference} title={title} action="remove"
                pending={watchlist.pending.includes(titleKey(reference))} onAction={watchlist.remove} />
            ))}
          </div>
        )
      )}
      <TmdbCredit />
    </section>
  )
}
