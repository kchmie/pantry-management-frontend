import { Check } from 'lucide-react'

type CheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  ariaLabel?: string
  className?: string
}

export function Checkbox({
  checked,
  onChange,
  label,
  disabled = false,
  ariaLabel,
  className = '',
}: CheckboxProps) {
  return (
    <label
      className={`inline-flex items-center gap-s8 select-none ${
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
      } ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        className={`flex size-6 shrink-0 items-center justify-center rounded-8 transition-colors peer-focus-visible:border-2 peer-focus-visible:border-border-focus peer-focus-visible:bg-accent-surface ${
          checked
            ? 'border border-transparent bg-action-primary text-action-ink'
            : 'border-[1.5px] border-border-control bg-background-surface'
        }`}
      >
        {checked && <Check className="size-3.5 stroke-[2.5]" />}
      </span>

      {label && <span className="text-small text-text-primary">{label}</span>}
    </label>
  )
}
