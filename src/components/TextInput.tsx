import { AlertCircle } from 'lucide-react'

type TextInputProps = {
  label: string
  value?: string
  defaultValue?: string
  placeholder?: string
  type?: string
  error?: string
  hint?: string
  disabled?: boolean
  onChange?: (value: string) => void
  className?: string
}

export function TextInput({
  label,
  value,
  defaultValue,
  placeholder,
  type = 'text',
  error,
  hint,
  disabled = false,
  onChange,
  className = '',
}: TextInputProps) {
  return (
    <label className={`flex w-full flex-col gap-s4 ${className}`}>
      <span className={`text-label ${error ? 'text-status-danger-ink' : 'text-text-primary'}`}>
        {label}
      </span>

      <input
        type={type}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className={`h-11 w-full rounded-12 px-s12 text-small outline-none transition-colors disabled:cursor-not-allowed disabled:bg-action-disabled ${
          error
            ? 'border border-transparent bg-status-danger-surface text-status-danger-ink placeholder:text-status-danger-ink'
            : 'border border-border-subtle bg-background-surface text-text-primary placeholder:text-text-secondary focus:border-transparent focus:bg-accent-surface'
        }`}
      />

      {error && (
        <span role="alert" className="flex items-center gap-s4 text-label text-status-danger-ink">
          <AlertCircle className="size-3.5 shrink-0" />
          {error}
        </span>
      )}

      {!error && hint && <span className="text-label text-text-secondary">{hint}</span>}
    </label>
  )
}
