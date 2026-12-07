const statusStyles: Record<string, string> = {
  Pendente: 'bg-accent/20 text-ink border-accent/40',
  'Em andamento': 'bg-primary/15 text-primary-strong border-primary/30',
  'Concluído': 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300',
  Cancelado: 'bg-rose-500/12 text-rose-700 border-rose-500/25 dark:text-rose-300',
}

export function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status] ?? 'bg-primary/15 text-primary-strong border-primary/30'
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${style}`}>
      {status}
    </span>
  )
}
