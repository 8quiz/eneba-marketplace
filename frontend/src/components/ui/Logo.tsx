import { Link } from 'react-router'

const LOGO_URL = '/eneba/brand/logoFull.svg'

export function Logo({ width = 155 }: { width?: number }) {
  return (
    <Link to="/" aria-label="Eneba home" className="shrink-0 transition-opacity hover:opacity-85">
      <img src={LOGO_URL} alt="Eneba" width={width} height={Math.round(width * 0.31)} />
    </Link>
  )
}
