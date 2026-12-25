import type { ReactNode } from 'react'
import './MainLayout.css'

type MainLayoutProps = {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="main-layout">
      <header className="main-layout__header">
        <a className="main-layout__brand" href={import.meta.env.BASE_URL} aria-label="Movie Mix, inicio">
          <span className="main-layout__brand-mark" aria-hidden="true">m<span>.</span></span>
          <span>movie mix<span className="main-layout__brand-dot">.</span></span>
        </a>
        <span className="main-layout__header-note">PARA LOS QUE SIEMPRE DICEN «¿QUÉ VEMOS?»</span>
      </header>
      <main className="main-layout__main">{children}</main>
      <footer className="main-layout__footer">
        <span>HECHO PARA DISFRUTAR LA HISTORIA</span>
        <span>© MOVIE MIX</span>
      </footer>
    </div>
  )
}
