import { Button } from '../../components/atoms/Button/Button'
import './LoginPage.css'

type LoginPageProps = {
  loading: boolean
  processing: boolean
  error: string | null
  signIn: () => void
}

export function LoginPage({ loading, processing, error, signIn }: LoginPageProps) {
  return (
    <section className="login-page">
      <div className="login-page__content">
        <p className="login-page__eyebrow"><span aria-hidden="true" /> TU PRÓXIMA BUENA HISTORIA</p>
        <h1 className="login-page__title">Menos buscar.<br /><em>Más disfrutar.</em></h1>
        <p className="login-page__description">
          Todas esas pelis y series que no quieres olvidar, en un solo lugar. La próxima noche de sofá empieza aquí.
        </p>
        <div className="login-page__action">
          {loading ? (
            <p className="login-page__status" role="status">Comprobando tu sesión...</p>
          ) : (
            <>
              <Button onClick={signIn} disabled={processing}>
                <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.75 3.27-8.1Z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.24 1.06-3.71 1.06-2.87 0-5.3-1.94-6.17-4.54H2.15v2.84A11 11 0 0 0 12 23Z" />
                  <path fill="#FBBC05" d="M5.83 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.15a11 11 0 0 0 0 9.88l3.68-2.84Z" />
                  <path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.58 10.58 0 0 0 12 1a11 11 0 0 0-9.85 6.06L5.83 9.9C6.7 7.3 9.13 5.36 12 5.36Z" />
                </svg>
                {processing ? 'Conectando...' : 'Continuar con Google'}
                <span aria-hidden="true">↗</span>
              </Button>
              <p className="login-page__hint">Tu lista personal te está esperando.</p>
            </>
          )}
          {error && <p className="login-page__error" role="alert">{error}</p>}
        </div>
      </div>
      <div className="login-page__art" aria-hidden="true">
        <div className="login-page__art-top"><span>UNA LISTA. MUCHAS HISTORIAS.</span><span>✳</span></div>
        <div className="login-page__ticket">
          <div className="login-page__ticket-label">TU PASE PARA UNA BUENA HISTORIA</div>
          <div className="login-page__ticket-icon">▶</div>
          <div className="login-page__ticket-title">La próxima<br /><em>la eliges tú.</em></div>
          <div className="login-page__ticket-bottom"><span>MOVIE MIX CLUB</span><span>EST. AHORA</span></div>
        </div>
        <div className="login-page__art-bottom"><span>PELÍCULAS + SERIES</span><span>BUENAS HISTORIAS, SIEMPRE.</span></div>
      </div>
    </section>
  )
}
