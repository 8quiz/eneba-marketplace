import { useState, type SyntheticEvent } from 'react'

interface PriceFilterProps {
  minPrice: string
  maxPrice: string
  boundsCents: [number, number]
  onApply: (minPrice: string, maxPrice: string) => void
}

const inputClass =
  'h-10 w-full min-w-0 border border-[#401a96] bg-[#461ea3] px-2.5 text-[14px] font-semibold placeholder:text-muted focus:border-yellow focus:outline-none'

export function PriceFilter({ minPrice, maxPrice, boundsCents, onApply }: PriceFilterProps) {
  const urlKey = `${minPrice}|${maxPrice}`
  const [draft, setDraft] = useState({ key: urlKey, min: minPrice, max: maxPrice })
  const current = draft.key === urlKey ? draft : { key: urlKey, min: minPrice, max: maxPrice }

  const submit = (event: SyntheticEvent) => {
    event.preventDefault()
    let [min, max] = [current.min.trim(), current.max.trim()]
    if (min && max && Number(min) > Number(max)) [min, max] = [max, min]
    if (min !== minPrice || max !== maxPrice) onApply(min, max)
  }

  const [low, high] = boundsCents.map((c) => Math.floor(c / 100))

  return (
    <form onSubmit={submit} onBlur={submit} className="flex items-center gap-2">
      <label className="flex-1">
        <span className="sr-only">Minimum price in euros</span>
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          placeholder={String(low)}
          value={current.min}
          onChange={(e) => setDraft({ ...current, min: e.target.value })}
          className={inputClass}
        />
      </label>
      <span aria-hidden="true">-</span>
      <label className="flex-1">
        <span className="sr-only">Maximum price in euros</span>
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          placeholder={String(high + 1)}
          value={current.max}
          onChange={(e) => setDraft({ ...current, max: e.target.value })}
          className={inputClass}
        />
      </label>
      <button type="submit" className="sr-only">
        Apply price range
      </button>
    </form>
  )
}
