import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components'
import { useAuth } from '../context/useAuth'

// Tymczasowy placeholder chronionego widoku aplikacji
export function HomePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
      navigate('/login', { replace: true })
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background-page px-s16 py-s24">
      <section className="flex w-full max-w-[440px] flex-col gap-s16 rounded-24 border border-border-subtle bg-background-surface p-s24 sm:p-s32">
        <div className="flex items-start justify-between gap-s12">
          <div className="flex flex-col gap-s4">
            <h1 className="text-heading-section text-text-primary">Witaj, {user?.name}</h1>
            <p className="text-small text-text-secondary">{user?.email}</p>
          </div>
          {/* <ThemeToggle /> */}
        </div>

        <p className="text-small text-text-secondary">
          Jesteś zalogowany. Tutaj pojawi się docelowy widok spiżarni.
        </p>

        <Button
          variant="secondary"
          loading={loggingOut}
          loadingText="Wylogowywanie..."
          onClick={handleLogout}
          className="w-full"
        >
          Wyloguj się
        </Button>
      </section>
    </main>
  )
}
