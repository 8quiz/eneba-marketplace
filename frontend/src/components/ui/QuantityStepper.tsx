interface QuantityStepperProps {
  quantity: number
  label: string
  max?: number
  size?: 'sm' | 'md'
  onChange: (quantity: number) => void
}

const styles = {
  sm: { box: 'gap-1 text-[13px]', button: 'size-5', value: 'min-w-4' },
  md: { box: 'gap-3 text-[16px]', button: 'size-7', value: 'min-w-5' },
}

export function QuantityStepper({ quantity, label, max = 10, size = 'sm', onChange }: QuantityStepperProps) {
  const style = styles[size]
  const button = `flex items-center justify-center font-extrabold transition-colors hover:text-yellow disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-white ${style.button}`

  return (
    <div className={`flex items-center ${style.box}`}>
      <button
        type="button"
        aria-label={`Decrease quantity of ${label}`}
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        className={button}
      >
        -
      </button>
      <span className={`text-center font-semibold ${style.value}`} aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity of ${label}`}
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className={button}
      >
        +
      </button>
    </div>
  )
}
