import { Clock } from 'lucide-react'

export type ExpiryStatus = 'soon' | 'expired' | 'fresh' | 'none'

type ExpiryBadgeProps = {
  status: ExpiryStatus
  label: string
  className?: string
}

const COLORS = {
  soon: 'bg-status-warning-surface text-status-warning-ink',
  expired: 'bg-status-danger-surface text-status-danger-ink',
  fresh: 'bg-status-success-surface text-status-success-ink',
  none: 'bg-background-subtle text-text-secondary',
}

export function ExpiryBadge({ status, label, className = '' }: ExpiryBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-s4 rounded-pill px-s8 py-s4 text-label whitespace-nowrap ${COLORS[status]} ${className}`}
    >
      <Clock className="size-3.5 shrink-0" />
      {label}
    </span>
  )
}
