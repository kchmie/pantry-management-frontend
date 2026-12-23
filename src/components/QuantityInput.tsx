import { AlertCircle, ChevronDown } from 'lucide-react'

const UNITS = ['szt.', 'opak.', 'g', 'kg', 'ml', 'l']

type QuantityInputProps = {
  label?: string
  amount: string
  unit: string
  units?: string[]
  error?: string
  onAmountChange: (amount: string) => void
  onUnitChange: (unit: string) => void
  disabled?: boolean
  className?: string
}

export function QuantityInput({
  label = 'Ilość i jednostka',
  amount,
  unit,
  units = UNITS,
  error,
  onAmountChange,
  onUnitChange,
  disabled = false,
  className = '',
}: QuantityInputProps) {
  return (
    <div className={`flex w-full flex-col gap-s8 ${className}`}>
      <span className={`text-label ${error ? 'text-status-danger-ink' : 'text-text-primary'}`}>
        {label}
      </span>

      <div className="flex w-full gap-s8">
        <input
          type="number"
          min={0}
          step="any"
          value={amount}
          disabled={disabled}
          aria-label="Ilość"
          onChange={(e) => onAmountChange(e.target.value)}
          className={`h-11 min-w-0 flex-1 rounded-12 px-s12 text-small outline-none transition-colors disabled:cursor-not-allowed disabled:bg-action-disabled ${
            error
              ? 'border border-transparent bg-status-danger-surface text-status-danger-ink'
              : 'border border-border-subtle bg-background-surface text-text-primary focus:border-transparent focus:bg-accent-surface'
          }`}
        />

        <div className="relative w-24 shrink-0">
          <select
            value={unit}
            disabled={disabled}
            aria-label="Jednostka"
            onChange={(e) => onUnitChange(e.target.value)}
            className="h-11 w-full cursor-pointer appearance-none rounded-12 border border-border-subtle bg-background-surface pl-s12 pr-8 text-small text-text-primary outline-none transition-colors focus:border-transparent focus:bg-accent-surface disabled:cursor-not-allowed disabled:bg-action-disabled"
          >
            {units.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-s12 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
        </div>
      </div>

      {error && (
        <span role="alert" className="flex items-center gap-s4 text-label text-status-danger-ink">
          <AlertCircle className="size-3.5 shrink-0" />
          {error}
        </span>
      )}
    </div>
  )
}
