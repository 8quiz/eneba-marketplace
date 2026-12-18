import { CircleAlert } from 'lucide-react'

export function FormError({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <p role="alert" className="flex items-start gap-2 bg-sale/90 px-3 py-2.5 text-[13px] font-semibold">
      <CircleAlert size={16} className="mt-px shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}
