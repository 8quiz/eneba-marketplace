import { Link, Outlet } from 'react-router'
import { GlobeIcon } from '../ui/EnebaIcons'
import { Logo } from '../ui/Logo'

const YEAR = new Date().getFullYear()

export function AuthLayout() {
  return (
    <div data-auth-screen className="flex min-h-screen flex-col bg-surface">
      <header className="px-6 pt-6">
        <Logo width={172} />
      </header>

      <main className="flex w-full flex-1 flex-col items-center justify-center gap-12 px-5 py-12 lg:flex-row lg:justify-between lg:px-[125px]">
        <p className="max-w-[760px] text-[48px] leading-[1.1] font-extrabold sm:text-[72px] lg:text-[90px] lg:leading-[88px]" aria-hidden="true">
          Hi!
          <br />
          It’s nice to see you!
        </p>
        <Outlet />
      </main>

      <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 pb-6 text-[14px] font-extrabold">
        <span className="group flex items-center gap-1.5 font-semibold">
          <GlobeIcon /> English EU
        </span>
        <Link to="/" className="hover:text-yellow">
          Back to store
        </Link>
        <Link to="/store" className="hover:text-yellow">
          Browse games
        </Link>
        <span className="font-semibold">Copyright © {YEAR} Eneba-style demo. Not affiliated with Eneba.</span>
      </footer>
    </div>
  )
}
