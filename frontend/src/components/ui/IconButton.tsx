import type { ReactNode } from 'react'

export function IconButton({
  children,
  onClick,
  label,
  tone = 'default',
}: {
  children: ReactNode
  onClick: () => void
  label: string
  tone?: 'default' | 'danger'
}) {
  const toneClass =
    tone === 'danger'
      ? 'text-muted hover:bg-rose-500/10 hover:text-rose-500'
      : 'text-muted hover:bg-bg hover:text-ink'

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`rounded-xl p-2 transition duration-150 ${toneClass}`}
    >
      {children}
    </button>
  )
}
