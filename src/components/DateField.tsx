import { ChevronDown } from 'lucide-react'

export type ExpiryDateType = 'use_by' | 'best_before' | 'none'

const HINTS = {
  use_by: 'Termin przydatności. Po tej dacie nie spożywaj produktu.',
  best_before: 'Data minimalnej trwałości. Po dacie sprawdź zapach i wygląd.',
  none: 'Produkt bez określonej daty ważności (np. sól, miód).',
}

type DateFieldProps = {
  label?: string
  type: ExpiryDateType
  date: string
  onTypeChange: (type: ExpiryDateType) => void
  onDateChange: (date: string) => void
  disabled?: boolean
  className?: string
}

export function DateField({
  label = 'Termin ważności',
  type,
  date,
  onTypeChange,
  onDateChange,
  disabled = false,
  className = '',
}: DateFieldProps) {
  return (
    <div className={`flex w-full flex-col gap-s8 ${className}`}>
      <span className="text-label text-text-primary">{label}</span>

      <div className="relative w-full">
        <select
          value={type}
          disabled={disabled}
          aria-label="Rodzaj terminu"
          onChange={(e) => onTypeChange(e.target.value as ExpiryDateType)}
          className="h-11 w-full cursor-pointer appearance-none rounded-12 border border-border-subtle bg-background-surface pl-s12 pr-9 text-small text-text-primary outline-none transition-colors focus:border-transparent focus:bg-accent-surface disabled:cursor-not-allowed disabled:bg-action-disabled"
        >
          <option value="use_by">Należy spożyć do</option>
          <option value="best_before">Najlepiej spożyć przed</option>
          <option value="none">Brak daty</option>
        </select>
        <ChevronDown className="pointer-events-none absolute right-s12 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
      </div>

      {type !== 'none' && (
        <input
          type="date"
          value={date}
          disabled={disabled}
          aria-label="Data ważności"
          onChange={(e) => onDateChange(e.target.value)}
          className="h-11 w-full rounded-12 border border-border-subtle bg-background-surface px-s12 text-small text-text-primary outline-none transition-colors focus:border-transparent focus:bg-accent-surface disabled:cursor-not-allowed disabled:bg-action-disabled"
        />
      )}

      <p className="text-label text-text-secondary">{HINTS[type]}</p>
    </div>
  )
}
