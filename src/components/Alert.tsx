import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react'

type AlertProps = {
  variant?: 'success' | 'warning' | 'danger'
  title: string
  description?: string
  className?: string
}

export function Alert({
  variant = 'success',
  title,
  description,
  className = '',
}: AlertProps) {
  let colorClass = 'bg-status-success-surface text-status-success-ink'
  let Icon = CheckCircle2

  if (variant === 'warning') {
    colorClass = 'bg-status-warning-surface text-status-warning-ink'
    Icon = AlertTriangle
  }
  if (variant === 'danger') {
    colorClass = 'bg-status-danger-surface text-status-danger-ink'
    Icon = AlertCircle
  }

  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      className={`flex w-full items-start gap-s12 rounded-12 p-s12 ${colorClass} ${className}`}
    >
      <Icon className="mt-0.5 size-4.5 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-s4">
        <p className="text-action">{title}</p>
        {description && <p className="text-label">{description}</p>}
      </div>
    </div>
  )
}
