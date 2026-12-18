import { useId, type InputHTMLAttributes } from 'react'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
}

export function TextField({ label, hint, className = '', ...input }: TextFieldProps) {
  const id = useId()
  const hintId = `${id}-hint`

  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        placeholder={label}
        aria-describedby={hint ? hintId : undefined}
        className="h-[55px] w-full bg-field px-5 text-[15px] font-semibold text-white outline-none placeholder:font-normal placeholder:text-[#a89bd0] focus:ring-2 focus:ring-yellow"
        {...input}
      />
      {hint && (
        <p id={hintId} className="mt-1.5 text-[12px] text-soft">
          {hint}
        </p>
      )}
    </div>
  )
}
