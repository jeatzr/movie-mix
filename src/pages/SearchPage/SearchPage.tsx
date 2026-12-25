import { useOutletContext } from 'react-router'
import { Button } from '../../components/atoms/Button/Button'
import { SearchBar } from '../../components/molecules/SearchBar/SearchBar'
import { TitleCard } from '../../components/molecules/TitleCard/TitleCard'
import { TmdbCredit } from '../../components/molecules/TmdbCredit/TmdbCredit'
import { useSearch } from '../../hooks/useSearch'
import { useWatchlist } from '../../hooks/useWatchlist'
import { titleKey } from '../../types/title'
import type { User } from '../../types/user'
import '../titles.css'

export function SearchPage() {
  const { user } = useOutletContext<{ user: User }>()
  const search = useSearch()
  const watchlist = useWatchlist(user.uid)
  const saved = new Set(watchlist.titles.map(titleKey))

  return (
    <section className="titles-page">
      <p className="titles-page__eyebrow">TU PRÓXIMA BUENA HISTORIA</p>
      <h1 className="titles-page__heading">¿Qué te apetece ver?</h1>
      <p className="titles-page__description">Encuentra películas y series y guárdalas para otro momento.</p>
      <SearchBar onSearch={search.search} loading={search.loading} />
      {watchlist.loading && <p className="titles-page__message" role="status">Cargando tu lista...</p>}
      {watchlist.error && <p className="titles-page__error" role="alert">{watchlist.error}</p>}
      {watchlist.actionError && <p className="titles-page__error" role="alert">{watchlist.actionError}</p>}
      {search.loading && <p className="titles-page__message" role="status">Buscando títulos...</p>}
      {search.error && <p className="titles-page__error" role="alert">{search.error}</p>}
      {search.results && (
        <div className="titles-page__results">
          <h2 className="titles-page__section-title">Resultados</h2>
          {search.results.length === 0 && !search.hasMore ? <p className="titles-page__message">No hemos encontrado títulos. Prueba con otro nombre.</p> : (
            <div className="titles-page__grid">
              {search.results.map((title) => (
                <TitleCard key={titleKey(title)} reference={title} title={title} saved={saved.has(titleKey(title))}
                  pending={watchlist.pending.includes(titleKey(title))} disabled={watchlist.loading || !!watchlist.error}
                  action="add" onAction={watchlist.add} />
              ))}
            </div>
          )}
          {search.hasMore && <div className="titles-page__more"><Button variant="secondary" onClick={search.loadMore} disabled={search.loading}>Cargar más</Button></div>}
        </div>
      )}
      <TmdbCredit />
    </section>
  )
}
