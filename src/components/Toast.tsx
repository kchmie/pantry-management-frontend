import { AlertCircle, CheckCircle2, X } from 'lucide-react'

type ToastProps = {
  variant?: 'success' | 'error'
  message: string
  onClose?: () => void
  className?: string
}

export function Toast({
  variant = 'success',
  message,
  onClose,
  className = '',
}: ToastProps) {
  const isError = variant === 'error'
  const Icon = isError ? AlertCircle : CheckCircle2

  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`inline-flex max-w-full items-center gap-s12 rounded-12 px-s16 py-s12 ${
        isError
          ? 'bg-status-danger-surface text-status-danger-ink'
          : 'bg-status-success-surface text-status-success-ink'
      } ${className}`}
    >
      <Icon className="size-4.5 shrink-0" />
      <p className="min-w-0 flex-1 text-action">{message}</p>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Zamknij komunikat"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-8 p-0.5 hover:opacity-75"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
