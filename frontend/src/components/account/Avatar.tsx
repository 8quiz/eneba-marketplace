const sizes = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-20',
}

export function Avatar({ size = 'md' }: { size?: keyof typeof sizes }) {
  return (
    <img
      src="/eneba/brand/enebian.svg"
      alt=""
      aria-hidden="true"
      className={`${sizes[size]} shrink-0 rounded-full border-2 border-[#3ddcb3] bg-surface`}
    />
  )
}
