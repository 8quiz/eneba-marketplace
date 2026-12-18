import { SearchX } from 'lucide-react'
import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="container-eneba flex flex-col items-center gap-4 py-24 text-center">
      <SearchX size={56} strokeWidth={1.25} className="text-yellow" aria-hidden="true" />
      <h1 className="text-[30px] font-extrabold">Page not found</h1>
      <p className="max-w-md text-[15px] text-soft">The page you are looking for doesn’t exist or has moved.</p>
      <div className="flex gap-3">
        <Link to="/" className="bg-yellow px-6 py-2.5 text-[15px] font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active">
          Back to homepage
        </Link>
        <Link to="/store" className="border border-white px-6 py-2.5 text-[15px] font-extrabold transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40">
          Browse the store
        </Link>
      </div>
    </div>
  )
}
