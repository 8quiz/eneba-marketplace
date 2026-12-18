import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { Banner } from '../../types/api'
import { Skeleton } from '../ui/Skeleton'

const AUTOPLAY_MS = 6000
const artFit = 'bg-no-repeat [background-size:auto_100%]'

export function HeroBanner({ banners }: { banners: Banner[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || banners.length < 2) return
    const timer = setInterval(() => setActive((i) => (i + 1) % banners.length), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [paused, banners.length])

  return (
    <section
      aria-label="Featured promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="@container mx-auto flex aspect-[5/1] w-full max-w-[1920px] overflow-hidden bg-surface"
    >
      {banners.map((banner, index) => {
        const isActive = index === active
        return (
          <div
            key={banner.id}
            className={`relative min-w-[10%] overflow-hidden ${artFit} [background-position:calc(50%_+_5cqw)_top] shadow-[0_-4px_20px_0_rgba(0,0,0,0.7)] transition-[flex-grow] duration-250 ease-in-out ${
              isActive ? 'grow' : 'grow-0'
            }`}
            style={{ backgroundImage: `url(${banner.imageUrl})`, zIndex: banners.length - index }}
          >
            <Link
              to={banner.linkUrl}
              tabIndex={isActive ? 0 : -1}
              aria-label={banner.title}
              className={`absolute inset-y-0 left-0 focus-visible:bg-black/25 focus-visible:outline-none ${isActive ? 'w-full' : 'w-0'}`}
            >
              <span className="sr-only">{banner.subtitle}</span>
            </Link>
            <button
              type="button"
              tabIndex={isActive ? -1 : 0}
              aria-hidden={isActive}
              aria-label={`Show: ${banner.title}`}
              onClick={() => setActive(index)}
              className={`absolute inset-y-0 left-0 w-[10cqw] ${artFit} bg-right-top transition-transform duration-150 ease-in-out after:absolute after:inset-0 after:hidden after:bg-black/25 hover:after:block focus-visible:outline-none focus-visible:after:block ${
                isActive ? '-translate-x-full' : 'translate-x-0'
              }`}
              style={{ backgroundImage: `url(${banner.thumbUrl})` }}
            />
          </div>
        )
      })}
    </section>
  )
}

export function HeroBannerSkeleton() {
  return <Skeleton className="aspect-[5/1] w-full" />
}
