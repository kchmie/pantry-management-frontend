import type { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  loadingText?: string
  icon?: ReactNode
  onClick?: () => void
  className?: string
}

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  loading = false,
  loadingText,
  icon,
  onClick,
  className = '',
}: ButtonProps) {
  let colorClass = 'bg-action-primary text-action-ink hover:bg-action-hover'
  if (variant === 'secondary') {
    colorClass = 'bg-background-subtle text-text-primary hover:bg-accent-surface hover:text-accent-ink'
  }
  if (variant === 'danger') {
    colorClass = 'bg-status-danger-surface text-status-danger-ink hover:opacity-90'
  }
  if (disabled) {
    colorClass = 'bg-action-disabled text-text-secondary cursor-not-allowed'
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex h-11 items-center justify-center gap-s8 rounded-12 px-s16 text-action whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus ${
        disabled ? '' : loading ? 'cursor-wait' : 'cursor-pointer'
      } ${colorClass} ${className}`}
    >
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          <span>{loadingText || children}</span>
        </>
      ) : (
        <>
          {icon}
          <span>{children}</span>
        </>
      )}
    </button>
  )
}
