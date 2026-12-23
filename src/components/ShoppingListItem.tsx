import { Pencil, Plus } from 'lucide-react'
import { Checkbox } from './Checkbox'

type ShoppingListItemProps = {
  name: string
  details: string
  bought: boolean
  onToggle: (bought: boolean) => void
  onEdit?: () => void
  onMoveToPantry?: () => void
  className?: string
}

export function ShoppingListItem({
  name,
  details,
  bought,
  onToggle,
  onEdit,
  onMoveToPantry,
  className = '',
}: ShoppingListItemProps) {
  return (
    <div
      className={`flex w-full items-center gap-s12 rounded-16 border border-border-subtle bg-background-surface p-s12 ${className}`}
    >
      <Checkbox
        checked={bought}
        onChange={onToggle}
        ariaLabel={`Oznacz ${name} jako ${bought ? 'do kupienia' : 'kupione'}`}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-s4">
        <p
          className={`truncate text-heading-product ${
            bought ? 'text-text-secondary line-through' : 'text-text-primary'
          }`}
        >
          {name}
        </p>
        <p className="truncate text-small text-text-secondary">{details}</p>
      </div>

      {!bought && onEdit && (
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edytuj ${name}`}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-8 bg-background-subtle p-s8 text-text-primary transition-colors hover:bg-accent-surface hover:text-accent-ink"
        >
          <Pencil className="size-4" />
        </button>
      )}

      {bought && onMoveToPantry && (
        <button
          type="button"
          onClick={onMoveToPantry}
          className="inline-flex shrink-0 cursor-pointer items-center gap-s4 rounded-12 bg-accent-surface px-s12 py-s8 text-label text-accent-ink transition-opacity hover:opacity-90"
        >
          <Plus className="size-3.5 shrink-0" />
          Do spiżarni
        </button>
      )}
    </div>
  )
}
