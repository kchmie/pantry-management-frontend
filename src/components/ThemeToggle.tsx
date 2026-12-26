import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type ThemeToggleProps = {
  className?: string
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const handleToggle = () => {
    const root = document.documentElement
    root.classList.add('theme-transition')

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }

    const next = !dark
    setDark(next)
    localStorage.setItem('theme', next ? 'dark' : 'light')

    timeoutRef.current = window.setTimeout(() => {
      root.classList.remove('theme-transition')
    }, 300)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? 'Przełącz na tryb jasny' : 'Przełącz na tryb ciemny'}
      onClick={handleToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-pill border border-border-subtle bg-background-subtle p-0.5 opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus ${className}`}
    >
      <span
        className={`flex size-4.5 items-center justify-center rounded-pill bg-background-surface text-text-secondary transition-transform ${
          dark ? 'translate-x-5' : 'translate-x-0'
        }`}
      >
        {dark ? <Moon className="size-3" /> : <Sun className="size-3" />}
      </span>
    </button>
  )
}
