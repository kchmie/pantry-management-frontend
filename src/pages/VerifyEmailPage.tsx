import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { isValidVerificationUrl, resendVerificationEmail, verifyEmail } from '../api/auth'
import { Alert, Button } from '../components'
import { useAuth } from '../context/useAuth'

export function VerifyEmailPage() {
  const { user, loading: authLoading, refreshUser, logout } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const verificationUrl = searchParams.get('url') || ''
  const hasUrlParam = searchParams.has('url')
  const validUrl = isValidVerificationUrl(verificationUrl)

  const [verifying, setVerifying] = useState(false)
  const [verified, setVerified] = useState(false)
  const [resending, setResending] = useState(false)
  const [resent, setResent] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')

  if (authLoading) {
    return null
  }

  // Tryb bez linku z maila: ekran z prośbą o weryfikację (wymaga zalogowania)
  if (!hasUrlParam) {
    if (!user) {
      return <Navigate to="/login" replace />
    }
    if (user.email_verified_at) {
      return <Navigate to="/" replace />
    }
  }

  const handleVerify = async () => {
    setVerifying(true)
    setError('')

    try {
      const res = await verifyEmail(verificationUrl)

      if (res.ok) {
        const updatedUser = await refreshUser()
        if (updatedUser) {
          navigate('/', { replace: true })
          return
        }
        setVerified(true)
        return
      }

      if (res.status === 403 || res.status === 404) {
        setError('Link weryfikacyjny jest nieprawidłowy lub wygasł.')
      } else if (res.status === 429) {
        setError('Za dużo prób. Spróbuj ponownie za minutę.')
      } else {
        setError(res.data?.message || 'Nie udało się potwierdzić adresu e-mail.')
      }
    } catch {
      setError('Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.')
    } finally {
      setVerifying(false)
    }
  }

  const handleResend = async () => {
    setResending(true)
    setError('')
    setResent(false)

    try {
      const res = await resendVerificationEmail()

      if (res.ok) {
        if (res.data?.message === 'Email already verified.') {
          await refreshUser()
          navigate('/', { replace: true })
          return
        }
        setResent(true)
        return
      }

      if (res.status === 429) {
        setError('Za dużo prób. Spróbuj ponownie za minutę.')
      } else if (res.status === 503 || res.data?.code === 'EMAIL_DELIVERY_FAILED') {
        setError('Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.')
      } else {
        setError(res.data?.message || 'Nie udało się wysłać wiadomości weryfikacyjnej.')
      }
    } catch {
      setError('Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.')
    } finally {
      setResending(false)
    }
  }

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
      navigate('/login', { replace: true })
    } finally {
      setLoggingOut(false)
    }
  }

  // Widok po kliknięciu linku z wiadomości e-mail (/verify-email?url=...)
  if (hasUrlParam) {
    return (
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background-page px-s16 py-s24 sm:px-s24 sm:py-s40">
        <div className="flex w-full max-w-[440px] flex-col gap-s24">
          <section className="flex flex-col gap-s20 rounded-24 border border-border-subtle bg-background-surface p-s24 sm:p-s32">
            <div className="flex flex-col gap-s4">
              <h1 className="text-heading-section text-text-primary">Weryfikacja adresu e-mail</h1>
              <p className="text-small text-text-secondary">
                Potwierdź swój adres e-mail, aby odblokować pełny dostęp do konta.
              </p>
            </div>

            {!validUrl && (
              <>
                <Alert
                  variant="danger"
                  title="Nieprawidłowy link"
                  description="Link weryfikacyjny jest niekompletny lub nieprawidłowy."
                />
                <Link to={user ? '/verify-email' : '/login'} className="w-full">
                  <Button className="w-full">
                    {user ? 'Wyślij nowy link' : 'Przejdź do logowania'}
                  </Button>
                </Link>
              </>
            )}

            {validUrl && verified && (
              <>
                <Alert
                  variant="success"
                  title="Adres e-mail został potwierdzony"
                  description="Twoje konto jest już aktywne i gotowe do użycia."
                />
                <Link to={user ? '/' : '/login'} className="w-full">
                  <Button className="w-full">
                    {user ? 'Przejdź do aplikacji' : 'Przejdź do logowania'}
                  </Button>
                </Link>
              </>
            )}

            {validUrl && !verified && (
              <>
                {error && (
                  <Alert variant="danger" title="Błąd weryfikacji" description={error} />
                )}

                <Button
                  loading={verifying}
                  loadingText="Potwierdzanie..."
                  onClick={handleVerify}
                  className="w-full"
                >
                  Potwierdź adres e-mail
                </Button>

                {user && error && (
                  <Button
                    variant="secondary"
                    loading={resending}
                    loadingText="Wysyłanie..."
                    onClick={handleResend}
                    className="w-full"
                  >
                    Wyślij nowy link weryfikacyjny
                  </Button>
                )}

                {resent && (
                  <Alert
                    variant="success"
                    title="Wysłano nową wiadomość"
                    description="Sprawdź swoją skrzynkę i kliknij nowy link weryfikacyjny."
                  />
                )}
              </>
            )}
          </section>
        </div>
      </main>
    )
  }

  // Widok dla zalogowanego użytkownika z niezweryfikowanym adresem e-mail
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background-page px-s16 py-s24 sm:px-s24 sm:py-s40">
      <div className="flex w-full max-w-[440px] flex-col gap-s24">
        <section className="flex flex-col gap-s20 rounded-24 border border-border-subtle bg-background-surface p-s24 sm:p-s32">
          <div className="flex flex-col gap-s4">
            <h1 className="text-heading-section text-text-primary">Potwierdź adres e-mail</h1>
            <p className="text-small text-text-secondary">
              Wysłaliśmy link weryfikacyjny na adres{' '}
              <span className="font-bold text-text-primary">{user?.email}</span>. Kliknij go, aby
              korzystać z aplikacji.
            </p>
          </div>

          {resent && (
            <Alert
              variant="success"
              title="Wiadomość wysłana ponownie"
              description={`Sprawdź skrzynkę ${user?.email} (także folder spam).`}
            />
          )}

          {error && <Alert variant="danger" title="Nie udało się wysłać wiadomości" description={error} />}

          <div className="flex flex-col gap-s8">
            <Button
              loading={resending}
              loadingText="Wysyłanie..."
              disabled={loggingOut}
              onClick={handleResend}
              className="w-full"
            >
              Wyślij ponownie wiadomość
            </Button>

            <Button
              variant="secondary"
              loading={loggingOut}
              loadingText="Wylogowywanie..."
              disabled={resending}
              onClick={handleLogout}
              className="w-full"
            >
              Wyloguj się
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}
