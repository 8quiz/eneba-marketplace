import { CircleAlert, CircleCheck, X } from 'lucide-react'
import type { Toast } from '../../context/toastContext'

interface ToasterProps {
  toasts: Toast[]
  onDismiss: (id: number) => void
}

export function Toaster({ toasts, onDismiss }: ToasterProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[60] flex w-[min(420px,calc(100vw-24px))] -translate-x-1/2 flex-col gap-2.5"
    >
      {toasts.map((toast) => {
        const Icon = toast.tone === 'success' ? CircleCheck : CircleAlert
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex animate-[toast-in_200ms_ease-out] items-center gap-3 border-l-4 bg-brand-light px-4 py-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ${
              toast.tone === 'success' ? 'border-[#3ddcb3]' : 'border-sale'
            }`}
          >
            <Icon size={20} className={toast.tone === 'success' ? 'text-[#3ddcb3]' : 'text-sale'} aria-hidden="true" />
            <p className="flex-1 text-[14px] font-extrabold">{toast.message}</p>
            <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Dismiss" className="p-1 text-soft hover:text-yellow">
              <X size={16} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
