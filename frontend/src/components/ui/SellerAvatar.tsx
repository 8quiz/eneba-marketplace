const sizes = {
  xs: 'size-4 text-[9px]',
  md: 'size-10 text-[17px]',
}

export function SellerAvatar({ name, size = 'md' }: { name: string; size?: keyof typeof sizes }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-white leading-none font-extrabold text-brand ${sizes[size]}`}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}
