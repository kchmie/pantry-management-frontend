import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { GOOGLE_AUTH_URL, loginUser, registerUser } from '../api/auth'
import { Alert, Button, TextInput } from '../components'
import { GoogleIcon } from '../components/GoogleIcon'
import { useAuth } from '../context/useAuth'

const OAUTH_ERRORS: Record<string, string> = {
  GOOGLE_AUTH_CANCELLED: 'Rejestracja przez Google została anulowana.',
  ACCOUNT_ALREADY_EXISTS: 'Konto z tym adresem e-mail już istnieje.',
  GOOGLE_EMAIL_NOT_VERIFIED: 'Adres e-mail na koncie Google nie jest zweryfikowany.',
  ACCOUNT_CONFLICT: 'Nie udało się utworzyć konta. Spróbuj ponownie.',
}

export function RegisterPage() {
  const navigate = useNavigate()
  const { refreshUser } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const oauthErrorCode = searchParams.get('error')
  const initialOauthError = oauthErrorCode
    ? OAUTH_ERRORS[oauthErrorCode] || 'Nie udało się zarejestrować przez Google. Spróbuj ponownie.'
    : ''

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState(initialOauthError)
  const [successEmail, setSuccessEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const isBusy = loading || googleLoading

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
    if (serverError) setServerError('')
    if (successEmail) setSuccessEmail('')
    if (oauthErrorCode) setSearchParams({}, { replace: true })
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {}

    if (!name.trim()) {
      nextErrors.name = 'Podaj imię lub nazwę użytkownika.'
    }

    if (!email.trim()) {
      nextErrors.email = 'Podaj adres e-mail.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Podaj poprawny adres e-mail.'
    }

    if (!password) {
      nextErrors.password = 'Podaj hasło.'
    } else if (password.length < 8) {
      nextErrors.password = 'Hasło musi mieć co najmniej 8 znaków.'
    }

    if (!passwordConfirmation) {
      nextErrors.passwordConfirmation = 'Potwierdź hasło.'
    } else if (password !== passwordConfirmation) {
      nextErrors.passwordConfirmation = 'Hasła nie są takie same.'
    }

    return nextErrors
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setServerError('')
      return
    }

    setLoading(true)
    setErrors({})
    setServerError('')
    setSuccessEmail('')

    try {
      const res = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
        password_confirmation: passwordConfirmation,
      })

      if (res.ok) {
        const loginRes = await loginUser(email.trim(), password)
        if (loginRes.ok) {
          await refreshUser()
          navigate('/', { replace: true })
          return
        }

        setSuccessEmail(res.data?.email || email.trim())
        setName('')
        setEmail('')
        setPassword('')
        setPasswordConfirmation('')
        return
      }

      if (res.status === 422 && res.data?.errors) {
        const apiErrors = res.data.errors
        const nextErrors: Record<string, string> = {}

        if (apiErrors.name?.[0]) nextErrors.name = apiErrors.name[0]
        if (apiErrors.email?.[0]) {
          nextErrors.email = apiErrors.email[0].includes('already been taken')
            ? 'Konto z tym adresem e-mail już istnieje.'
            : apiErrors.email[0]
        }
        if (apiErrors.password?.[0]) nextErrors.password = apiErrors.password[0]

        setErrors(nextErrors)
      } else {
        setServerError(res.data?.message || 'Coś poszło nie tak. Spróbuj ponownie.')
      }
    } catch {
      setServerError('Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background-page px-s16 py-s24 sm:px-s24 sm:py-s40">
      <div className="flex w-full max-w-[440px] flex-col gap-s24">

        <section className="flex flex-col gap-s20 rounded-24 border border-border-subtle bg-background-surface p-s24 sm:p-s32">
          <div className="flex items-start justify-between gap-s12">
            <div className="flex flex-col gap-s4">
              <h1 className="text-heading-section text-text-primary">Utwórz konto</h1>
              <p className="text-small text-text-secondary">
                Zarejestruj się, aby kontrolować zapasy i terminy ważności w swojej spiżarni.
              </p>
            </div>
            {/* <ThemeToggle /> */}
          </div>

          {successEmail && (
            <Alert
              variant="success"
              title="Konto zostało utworzone"
              description={`Zarejestrowano konto dla adresu ${successEmail}.`}
            />
          )}

          {serverError && (
            <Alert
              variant="danger"
              title="Nie udało się utworzyć konta"
              description={serverError}
            />
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-s16">
            <TextInput
              label="Imię lub nazwa"
              placeholder="Np. Anna"
              autoComplete="name"
              disabled={isBusy}
              value={name}
              error={errors.name}
              onChange={(val) => {
                setName(val)
                clearFieldError('name')
              }}
            />

            <TextInput
              label="Adres e-mail"
              type="email"
              placeholder="nazwa@example.com"
              autoComplete="email"
              disabled={isBusy}
              value={email}
              error={errors.email}
              onChange={(val) => {
                setEmail(val)
                clearFieldError('email')
              }}
            />

            <TextInput
              label="Hasło"
              type={showPassword ? 'text' : 'password'}
              placeholder="Wpisz hasło"
              autoComplete="new-password"
              disabled={isBusy}
              value={password}
              error={errors.password}
              hint="Minimum 8 znaków"
              onChange={(val) => {
                setPassword(val)
                clearFieldError('password')
              }}
              endAdornment={
                <button
                  type="button"
                  tabIndex={-1}
                  disabled={isBusy}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
                  className="inline-flex size-8 items-center justify-center rounded-8 text-text-secondary transition-colors hover:bg-background-subtle hover:text-text-primary disabled:pointer-events-none disabled:opacity-50"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              }
            />

            <TextInput
              label="Potwierdzenie hasła"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Powtórz hasło"
              autoComplete="new-password"
              disabled={isBusy}
              value={passwordConfirmation}
              error={errors.passwordConfirmation}
              onChange={(val) => {
                setPasswordConfirmation(val)
                clearFieldError('passwordConfirmation')
              }}
              endAdornment={
                <button
                  type="button"
                  tabIndex={-1}
                  disabled={isBusy}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={
                    showConfirmPassword ? 'Ukryj potwierdzenie hasła' : 'Pokaż potwierdzenie hasła'
                  }
                  className="inline-flex size-8 items-center justify-center rounded-8 text-text-secondary transition-colors hover:bg-background-subtle hover:text-text-primary disabled:pointer-events-none disabled:opacity-50"
                >
                  {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              }
            />

            <Button
              type="submit"
              disabled={googleLoading}
              loading={loading}
              loadingText="Tworzenie konta..."
              className="mt-s4 w-full"
            >
              Utwórz konto
            </Button>
          </form>

          <div className="flex items-center gap-s12">
            <div className="h-px flex-1 bg-border-subtle" />
            <span className="text-label text-text-secondary">lub</span>
            <div className="h-px flex-1 bg-border-subtle" />
          </div>

          <Button
            type="button"
            variant="secondary"
            icon={<GoogleIcon />}
            disabled={loading}
            loading={googleLoading}
            loadingText="Przekierowywanie..."
            onClick={() => {
              setGoogleLoading(true)
              window.location.href = GOOGLE_AUTH_URL
            }}
            className="w-full border border-border-subtle bg-background-surface hover:bg-background-subtle hover:text-text-primary"
          >
            Zarejestruj się przez Google
          </Button>

          <p className="text-center text-small text-text-secondary">
            Masz już konto?{' '}
            <Link to="/login" className="font-bold text-text-primary underline-offset-4 hover:underline">
              Zaloguj się
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
