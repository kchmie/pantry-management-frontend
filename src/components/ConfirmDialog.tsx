import { useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from './Button'

type ConfirmDialogProps = {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  loading?: boolean
  inline?: boolean
  onConfirm: () => void
  onCancel: () => void
  className?: string
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Usuń',
  cancelLabel = 'Anuluj',
  loading = false,
  inline = false,
  onConfirm,
  onCancel,
  className = '',
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open || inline) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading) onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, inline, loading, onCancel])

  if (!open) return null

  const card = (
    <div
      role="dialog"
      className={`flex w-full max-w-[400px] flex-col gap-s16 rounded-24 border border-border-subtle bg-background-surface p-s24 ${className}`}
    >
      <div className="flex items-center gap-s12">
        <div className="inline-flex shrink-0 items-center justify-center rounded-12 bg-status-danger-surface p-s12 text-status-danger-ink">
          <Trash2 className="size-5" />
        </div>
        <h2 className="text-heading-section text-text-primary">{title}</h2>
      </div>

      <p className="text-small text-text-secondary">{description}</p>

      <div className="flex justify-end gap-s12">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  )

  if (inline) return card

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-s16"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onCancel()
      }}
    >
      {card}
    </div>
  )
}
