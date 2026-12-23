import { TrendingDown, TrendingUp } from 'lucide-react'

type StatCardProps = {
  label: string
  value: string
  trend?: string
  trendDirection?: 'positive' | 'negative' | 'neutral'
  description?: string
  className?: string
}

export function StatCard({
  label,
  value,
  trend,
  trendDirection = 'positive',
  description,
  className = '',
}: StatCardProps) {
  let trendClass = 'bg-status-success-surface text-status-success-ink'
  if (trendDirection === 'negative') {
    trendClass = 'bg-status-danger-surface text-status-danger-ink'
  }
  if (trendDirection === 'neutral') {
    trendClass = 'bg-background-subtle text-text-secondary'
  }

  return (
    <div
      className={`flex w-full flex-col items-start gap-s8 rounded-16 border border-border-subtle bg-background-surface p-s16 ${className}`}
    >
      <p className="text-small text-text-secondary">{label}</p>
      <p className="text-heading-mobile text-text-primary">{value}</p>

      {trend && (
        <span className={`inline-flex items-center gap-s4 rounded-pill px-s8 py-s4 text-label ${trendClass}`}>
          {trendDirection === 'positive' && <TrendingUp className="size-3 shrink-0" />}
          {trendDirection === 'negative' && <TrendingDown className="size-3 shrink-0" />}
          {trend}
        </span>
      )}

      {description && <p className="text-label text-text-secondary">{description}</p>}
    </div>
  )
}
