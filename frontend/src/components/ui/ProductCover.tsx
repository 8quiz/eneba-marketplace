import { useState } from 'react'

interface ProductCoverProps {
  src: string
  alt: string
  className?: string
}

export function ProductCover({ src, alt, className = '' }: ProductCoverProps) {
  const [landscape, setLandscape] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
      {landscape && (
        <img src={src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-xl" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={(e) => setLandscape(e.currentTarget.naturalWidth > e.currentTarget.naturalHeight)}
        className={`relative h-full w-full ${
          landscape ? 'object-contain' : 'object-cover'
        }`}
      />
    </div>
  )
}
