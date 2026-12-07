import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'

type Props = {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
  wide?: boolean
}

export function Modal({ title, open, onClose, children, wide }: Props) {
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-40 flex h-[100dvh] items-start justify-center overflow-hidden px-3 pb-14 pt-3 sm:items-center sm:px-4 sm:pb-20 sm:pt-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#263C42]/40 backdrop-blur-[2px] transition-opacity dark:bg-black/55"
        aria-label="Fechar"
        onClick={onClose}
      />
      <div
        className={`animate-scale-in relative z-10 box-border flex max-h-[calc(100dvh-24px)] w-full min-h-0 min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[var(--shadow)] sm:max-h-[calc(100dvh-32px)] ${wide ? 'max-w-2xl' : 'max-w-lg'}`}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6">
          <h2 className="text-lg font-semibold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-xl p-1.5 text-muted transition hover:bg-bg hover:text-ink"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pb-5 sm:px-6 sm:pb-6">
          {children}
        </div>
      </div>
    </div>
  )
}
