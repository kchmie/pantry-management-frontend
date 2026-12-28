import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { forgotPassword } from '../api/auth'
import { Alert, Button, TextInput } from '../components'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [serverError, setServerError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const trimmed = email.trim()
    if (!trimmed) {
      setEmailError('Podaj adres e-mail.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Podaj poprawny adres e-mail.')
      return
    }

    setLoading(true)
    setEmailError('')
    setServerError('')
    setSent(false)

    try {
      const res = await forgotPassword(trimmed)

      if (res.ok) {
        setSent(true)
        setEmail('')
        return
      }

      if (res.status === 429) {
        setServerError('Za dużo prób. Spróbuj ponownie za minutę.')
      } else if (res.status === 422 && res.data?.errors?.email?.[0]) {
        setEmailError(res.data.errors.email[0])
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
            <h1 className="text-heading-section text-text-primary">Resetowanie hasła</h1>
            <p className="text-small text-text-secondary">
              Podaj adres e-mail przypisany do konta, a wyślemy link do ustawienia nowego hasła.
            </p>
          </div>

          {sent && (
            <Alert
              variant="success"
              title="Sprawdź swoją skrzynkę"
              description="Jeśli konto istnieje, wysłaliśmy link do zresetowania hasła na podany adres e-mail."
            />
          )}

          {serverError && (
            <Alert variant="danger" title="Nie udało się wysłać linku" description={serverError} />
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-s16">
            <TextInput
              label="Adres e-mail"
              type="email"
              placeholder="nazwa@example.com"
              autoComplete="email"
              disabled={loading}
              value={email}
              error={emailError}
              onChange={(val) => {
                setEmail(val)
                if (emailError) setEmailError('')
                if (serverError) setServerError('')
                if (sent) setSent(false)
              }}
            />

            <Button
              type="submit"
              loading={loading}
              loadingText="Wysyłanie..."
              className="mt-s4 w-full"
            >
              Wyślij link do resetu
            </Button>
          </form>

          <p className="text-center text-small text-text-secondary">
            Pamiętasz hasło?{' '}
            <Link to="/login" className="font-bold text-text-primary underline-offset-4 hover:underline">
              Wróć do logowania
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
