import { Search } from 'lucide-react'

type SearchInputProps = {
  label?: string
  value?: string
  placeholder?: string
  onChange?: (value: string) => void
  className?: string
}

export function SearchInput({
  label = 'Szukaj produktu',
  value,
  placeholder,
  onChange,
  className = '',
}: SearchInputProps) {
  return (
    <label className={`flex w-full flex-col gap-s8 ${className}`}>
      {label && <span className="text-action text-text-primary">{label}</span>}

      <div className="flex h-11 w-full items-center gap-s8 rounded-12 border border-border-subtle bg-background-surface px-s12 transition-colors focus-within:border-transparent focus-within:bg-accent-surface">
        <Search className="size-4 shrink-0 text-text-secondary" />
        <input
          type="search"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full min-w-0 bg-transparent text-small text-text-primary placeholder:text-text-secondary outline-none"
        />
      </div>
    </label>
  )
}
