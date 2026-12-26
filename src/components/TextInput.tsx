import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'

type TextInputProps = {
  label: string
  value?: string
  defaultValue?: string
  placeholder?: string
  type?: string
  autoComplete?: string
  error?: string
  hint?: string
  disabled?: boolean
  endAdornment?: ReactNode
  onChange?: (value: string) => void
  className?: string
}

export function TextInput({
  label,
  value,
  defaultValue,
  placeholder,
  type = 'text',
  autoComplete,
  error,
  hint,
  disabled = false,
  endAdornment,
  onChange,
  className = '',
}: TextInputProps) {
  return (
    <label className={`flex w-full flex-col gap-s4 ${className}`}>
      <span className={`text-label ${error ? 'text-status-danger-ink' : 'text-text-primary'}`}>
        {label}
      </span>

      <div className="relative w-full">
        <input
          type={type}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className={`h-11 w-full rounded-12 px-s12 text-small outline-none transition-colors disabled:cursor-not-allowed disabled:bg-action-disabled ${endAdornment ? 'pr-10' : ''
            } ${error
              ? 'border border-transparent bg-status-danger-surface text-status-danger-ink placeholder:text-status-danger-ink'
              : 'border border-border-subtle bg-background-surface text-text-primary placeholder:text-text-secondary focus:border-transparent focus:bg-accent-surface'
            }`}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-s8 flex items-center">{endAdornment}</div>
        )}
      </div>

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
