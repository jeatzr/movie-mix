import { Link } from 'react-router'
import './MainNav.css'

type MainNavProps = {
  pathname: string
}

export function MainNav({ pathname }: MainNavProps) {
  return (
    <nav className="main-nav" aria-label="Navegación principal">
      <Link to="/" aria-current={pathname === '/' ? 'page' : undefined} className={`main-nav__link${pathname === '/' ? ' main-nav__link--active' : ''}`}>
        <span aria-hidden="true">⌕</span> Buscar
      </Link>
      <Link to="/watchlist" aria-current={pathname === '/watchlist' ? 'page' : undefined} className={`main-nav__link${pathname === '/watchlist' ? ' main-nav__link--active' : ''}`}>
        <span aria-hidden="true">▤</span> Mi lista
      </Link>
    </nav>
  )
}
