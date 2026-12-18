import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface AuthCardProps {
  title: string
  prompt: string
  linkLabel: string
  linkTo: string
  children: ReactNode
}

export function AuthCard({ title, prompt, linkLabel, linkTo, children }: AuthCardProps) {
  return (
    <section className="w-full max-w-[380px] shrink-0 bg-brand px-10 pt-7 pb-8" aria-labelledby="auth-title">
      <h1 id="auth-title" className="text-[22px] leading-tight font-extrabold tracking-wide">
        {title}
      </h1>
      <p className="mt-1 text-[12px] font-extrabold text-[#b591ce]">
        {prompt}{' '}
        <Link to={linkTo} className="text-yellow hover:underline">
          {linkLabel}
        </Link>
      </p>
      <div className="mt-6">{children}</div>
    </section>
  )
}
