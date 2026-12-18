export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-skeleton/50 before:absolute before:inset-0 before:animate-pulse before:bg-linear-to-r before:from-transparent before:via-brand/40 before:to-transparent ${className}`}
    />
  )
}
