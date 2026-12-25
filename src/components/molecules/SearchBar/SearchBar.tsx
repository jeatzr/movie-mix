import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../../atoms/Button/Button'
import './SearchBar.css'

type SearchBarProps = {
  onSearch: (query: string) => void
  loading: boolean
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [query, setQuery] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(query)
  }

  return (
    <form className="search-bar" onSubmit={submit} role="search">
      <label className="search-bar__label" htmlFor="title-search">Nombre de la película o serie</label>
      <div className="search-bar__controls">
        <input
          id="title-search"
          className="search-bar__input"
          type="search"
          placeholder="Por ejemplo, Interstellar"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Button type="submit">{loading ? 'Buscar de nuevo' : 'Buscar'}</Button>
      </div>
    </form>
  )
}
