import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { resetPassword } from '../api/auth'
import { Alert, Button, TextInput } from '../components'

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const email = searchParams.get('email') || ''
  const hasValidParams = Boolean(token && email)

  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
    if (serverError) setServerError('')
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {}

    if (!password) {
      nextErrors.password = 'Podaj nowe hasło.'
    } else if (password.length < 8) {
      nextErrors.password = 'Hasło musi mieć co najmniej 8 znaków.'
    }

    if (!passwordConfirmation) {
      nextErrors.passwordConfirmation = 'Potwierdź nowe hasło.'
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

    try {
      const res = await resetPassword({
        email,
        token,
        password,
        password_confirmation: passwordConfirmation,
      })

      if (res.ok) {
        setSuccess(true)
        setPassword('')
        setPasswordConfirmation('')
        return
      }

      if (res.status === 429) {
        setServerError('Za dużo prób. Spróbuj ponownie za minutę.')
      } else if (res.status === 422 && res.data?.code === 'INVALID_RESET_TOKEN') {
        setServerError('Link do resetowania hasła jest nieprawidłowy lub wygasł. Wygeneruj nowy.')
      } else if (res.status === 422 && res.data?.errors) {
        const apiErrors = res.data.errors
        const nextErrors: Record<string, string> = {}
        if (apiErrors.password?.[0]) nextErrors.password = apiErrors.password[0]
        if (apiErrors.password_confirmation?.[0]) {
          nextErrors.passwordConfirmation = apiErrors.password_confirmation[0]
        }
        if (Object.keys(nextErrors).length > 0) {
          setErrors(nextErrors)
        } else {
          setServerError(res.data?.message || 'Nie udało się zmienić hasła.')
        }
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
          <div className="flex flex-col gap-s4">
            <h1 className="text-heading-section text-text-primary">Nowe hasło</h1>
            <p className="text-small text-text-secondary">
              {hasValidParams
                ? `Ustaw nowe hasło dla konta ${email}.`
                : 'Ustaw nowe hasło do swojego konta.'}
            </p>
          </div>

          {!hasValidParams && (
            <>
              <Alert
                variant="danger"
                title="Nieprawidłowy link"
                description="Link do resetowania hasła jest niekompletny lub nieprawidłowy."
              />
              <Link to="/forgot-password" className="w-full">
                <Button className="w-full">Poproś o nowy link</Button>
              </Link>
            </>
          )}

          {hasValidParams && success && (
            <>
              <Alert
                variant="success"
                title="Hasło zostało zmienione"
                description="Możesz teraz zalogować się przy użyciu nowego hasła."
              />
              <Link to="/login" className="w-full">
                <Button className="w-full">Przejdź do logowania</Button>
              </Link>
            </>
          )}

          {hasValidParams && !success && (
            <>
              {serverError && (
                <Alert
                  variant="danger"
                  title="Nie udało się zmienić hasła"
                  description={serverError}
                />
              )}

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-s16">
                <TextInput
                  label="Nowe hasło"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Wpisz nowe hasło"
                  autoComplete="new-password"
                  disabled={loading}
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
                      disabled={loading}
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
                  placeholder="Powtórz nowe hasło"
                  autoComplete="new-password"
                  disabled={loading}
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
                      disabled={loading}
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={
                        showConfirmPassword
                          ? 'Ukryj potwierdzenie hasła'
                          : 'Pokaż potwierdzenie hasła'
                      }
                      className="inline-flex size-8 items-center justify-center rounded-8 text-text-secondary transition-colors hover:bg-background-subtle hover:text-text-primary disabled:pointer-events-none disabled:opacity-50"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  }
                />

                <Button
                  type="submit"
                  loading={loading}
                  loadingText="Zapisywanie..."
                  className="mt-s4 w-full"
                >
                  Ustaw nowe hasło
                </Button>
              </form>

              <p className="text-center text-small text-text-secondary">
                <Link
                  to="/forgot-password"
                  className="font-bold text-text-primary underline-offset-4 hover:underline"
                >
                  Wyślij nowy link
                </Link>
                {' · '}
                <Link
                  to="/login"
                  className="font-bold text-text-primary underline-offset-4 hover:underline"
                >
                  Wróć do logowania
                </Link>
              </p>
            </>
          )}
        </section>
      </div>
    </main>
  )
}
