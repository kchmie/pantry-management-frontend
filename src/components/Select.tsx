import { AlertCircle, ChevronDown } from 'lucide-react'

type SelectOption = {
  value: string
  label: string
}

type SelectProps = {
  label: string
  options: SelectOption[]
  value?: string
  defaultValue?: string
  placeholder?: string
  error?: string
  disabled?: boolean
  onChange?: (value: string) => void
  className?: string
}

export function Select({
  label,
  options,
  value,
  defaultValue,
  placeholder,
  error,
  disabled = false,
  onChange,
  className = '',
}: SelectProps) {
  const isEmpty = (value ?? defaultValue ?? '') === ''

  return (
    <label className={`flex w-full flex-col gap-s4 ${className}`}>
      <span className={`text-label ${error ? 'text-status-danger-ink' : 'text-text-primary'}`}>
        {label}
      </span>

      <div className="relative w-full">
        <select
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className={`h-11 w-full cursor-pointer appearance-none rounded-12 pl-s12 pr-9 text-small outline-none transition-colors disabled:cursor-not-allowed disabled:bg-action-disabled ${
            error
              ? 'border border-transparent bg-status-danger-surface text-status-danger-ink'
              : `border border-border-subtle bg-background-surface focus:border-transparent focus:bg-accent-surface ${
                  isEmpty ? 'text-text-secondary' : 'text-text-primary'
                }`
          }`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <ChevronDown className="pointer-events-none absolute right-s12 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
      </div>

      {error && (
        <span role="alert" className="flex items-center gap-s4 text-label text-status-danger-ink">
          <AlertCircle className="size-3.5 shrink-0" />
          {error}
        </span>
      )}
    </label>
  )
}
