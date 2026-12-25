import { Outlet, useLocation } from 'react-router'
import { Button } from '../../components/atoms/Button/Button'
import { MainNav } from '../../components/organisms/MainNav/MainNav'
import { useAuth } from '../../hooks/useAuth'
import { LoginPage } from '../LoginPage/LoginPage'
import './AuthPage.css'

export function AuthPage() {
  const { user, loading, processing, error, signIn, signOut } = useAuth()
  const { pathname } = useLocation()

  if (loading || !user) {
    return <LoginPage loading={loading} processing={processing} error={error} signIn={signIn} />
  }

  return (
    <div className="auth-page" key={user.uid}>
      <MainNav pathname={pathname} />
      <div className="auth-page__content">
        <div className="auth-page__account">
          <span>Hola, {user.name || user.email || 'bienvenido'}</span>
          <Button variant="secondary" onClick={signOut} disabled={processing}>
            {processing ? 'Cerrando sesión...' : 'Cerrar sesión'}
          </Button>
        </div>
        {error && <p className="auth-page__error" role="alert">{error}</p>}
        <Outlet context={{ user }} />
      </div>
    </div>
  )
}
