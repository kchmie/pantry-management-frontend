import { ChevronRight } from 'lucide-react'

type ShoppingListCardProps = {
  name: string
  totalCount: number
  boughtCount: number
  onClick?: () => void
  className?: string
}

export function ShoppingListCard({
  name,
  totalCount,
  boughtCount,
  onClick,
  className = '',
}: ShoppingListCardProps) {
  const progress = totalCount > 0 ? Math.min(100, Math.round((boughtCount / totalCount) * 100)) : 0

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full cursor-pointer flex-col items-start gap-s12 rounded-16 border border-border-subtle bg-background-surface p-s16 text-left transition-colors hover:border-border-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus ${className}`}
    >
      <div className="flex w-full items-center justify-between gap-s8">
        <span className="truncate text-heading-product text-text-primary">{name}</span>
        <ChevronRight className="size-4.5 shrink-0 text-text-secondary" />
      </div>

      <p className="text-small text-text-secondary">
        {totalCount} pozycji · {boughtCount} kupione
      </p>

      <div className="h-2 w-full overflow-hidden rounded-pill bg-background-subtle">
        <div
          className="h-full rounded-pill bg-banner-surface transition-[width]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </button>
  )
}
