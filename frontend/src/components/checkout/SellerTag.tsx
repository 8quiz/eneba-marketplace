import { SellerAvatar } from '../ui/SellerAvatar'

interface SellerTagProps {
  name: string
  soldBy?: boolean
  className?: string
}

export function SellerTag({ name, soldBy = false, className = '' }: SellerTagProps) {
  return (
    <p className={`flex min-w-0 items-center gap-2 text-[13px] font-extrabold ${className}`}>
      {soldBy && <span>Sold by</span>}
      <SellerAvatar name={name} size="xs" />
      <span className="truncate">{name}</span>
    </p>
  )
}
