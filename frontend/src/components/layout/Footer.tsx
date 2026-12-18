import { Link } from 'react-router'
import { footerColumns } from '../../config/navigation'
import { GlobeIcon } from '../ui/EnebaIcons'
import { Logo } from '../ui/Logo'
import { PaymentBadges } from './PaymentBadges'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-auto bg-black/70">
      <PaymentBadges />
      <div className="container-eneba pt-5 pb-[50px]">
        <div className="flex flex-wrap items-start gap-y-2 pb-[30px]">
          {footerColumns.map((column) => (
            <ul key={column.title} className="grid min-w-[180px] flex-auto pt-[30px] pr-2.5">
              <li className="pb-2.5 text-[14px] leading-[21px] font-extrabold">{column.title}</li>
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="block py-[3px] text-[12px] text-soft transition-colors hover:text-yellow">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-4">
            <Logo width={102} />
            <span className="flex items-center gap-1.5 text-[13px] leading-none font-extrabold">
              <GlobeIcon /> English EU | EUR
            </span>
          </div>
          <p className="max-w-[640px] text-[12px] leading-normal font-semibold text-muted">
            © {YEAR} Eneba-style marketplace built for the Eneba internship assignment. Demo only:
            payments are simulated and no real keys are sold. Not affiliated with Eneba.
          </p>
        </div>
      </div>
    </footer>
  )
}
