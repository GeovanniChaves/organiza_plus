import { CircleAlert, RefreshCw } from 'lucide-react'
import { Button } from './Button'

export function ErrorBanner({
  message,
  onRetry,
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div
      role="alert"
      className="animate-fade-in flex flex-col items-start justify-between gap-4 rounded-3xl border border-rose-200/80 bg-rose-50/90 p-5 text-rose-800 sm:flex-row sm:items-center dark:border-rose-900/70 dark:bg-rose-950/35 dark:text-rose-200"
    >
      <div className="flex items-start gap-3">
        <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
        <div>
          <p className="text-sm font-semibold">Não foi possível carregar os dados</p>
          <p className="mt-0.5 text-sm opacity-90">{message}</p>
        </div>
      </div>
      {onRetry ? (
        <Button
          variant="secondary"
          type="button"
          icon={<RefreshCw className="h-4 w-4" />}
          onClick={onRetry}
          className="shrink-0"
        >
          Tentar novamente
        </Button>
      ) : null}
    </div>
  )
}
