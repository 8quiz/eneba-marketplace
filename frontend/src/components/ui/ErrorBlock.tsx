import { RefreshCw } from 'lucide-react'

interface ErrorBlockProps {
  message?: string
  onRetry?: () => void
}

export function ErrorBlock({ message = 'This section could not be loaded.', onRetry }: ErrorBlockProps) {
  return (
    <div className="flex flex-col items-center gap-3 bg-surface/60 px-5 py-10 text-center text-muted">
      <p className="text-sm font-semibold">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-2 border border-white px-4 py-2 text-sm font-extrabold text-white transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40"
        >
          <RefreshCw size={14} /> Try again
        </button>
      )}
    </div>
  )
}
