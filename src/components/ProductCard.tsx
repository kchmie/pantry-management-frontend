import { ExpiryBadge, type ExpiryStatus } from './ExpiryBadge'

type ProductCardProps = {
  name: string
  quantity: string
  location: string
  expiryStatus: ExpiryStatus
  expiryLabel: string
  onClick?: () => void
  className?: string
}

export function ProductCard({
  name,
  quantity,
  location,
  expiryStatus,
  expiryLabel,
  onClick,
  className = '',
}: ProductCardProps) {
  const cardClass = `flex w-full flex-col items-start gap-s12 rounded-16 border border-border-subtle bg-background-surface p-s16 text-left ${className}`

  const content = (
    <>
      <div className="flex w-full items-start gap-s8 text-text-primary">
        <span className="min-w-0 flex-1 text-heading-product">{name}</span>
        <span className="shrink-0 text-action whitespace-nowrap">{quantity}</span>
      </div>

      <p className="text-small text-text-secondary">{location}</p>

      <ExpiryBadge status={expiryStatus} label={expiryLabel} />
    </>
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${cardClass} cursor-pointer transition-colors hover:border-border-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus`}
      >
        {content}
      </button>
    )
  }

  return <div className={cardClass}>{content}</div>
}
