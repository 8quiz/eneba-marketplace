import { UserRound } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router'
import { AuthCard } from '../components/auth/AuthCard'
import { FormError } from '../components/auth/FormError'
import { SubmitButton } from '../components/auth/SubmitButton'
import { TextField } from '../components/auth/TextField'
import { DEMO_USER } from '../config/demo'
import { useAuth } from '../context/authContext'
import { useSubmit } from '../hooks/useSubmit'
import { safeNext } from '../lib/redirect'

export function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const next = safeNext(searchParams.get('next'))
  const [form, setForm] = useState({ email: '', password: '' })
  const { pending, error, run } = useSubmit()

  if (user) return <Navigate to={next} replace />

  const submit = (event: FormEvent) => {
    event.preventDefault()
    void run(async () => {
      await login(form.email, form.password)
      navigate(next, { replace: true })
    })
  }

  return (
    <AuthCard
      title="Log in"
      prompt="New user?"
      linkLabel="Create account"
      linkTo={`/register?next=${encodeURIComponent(next)}`}
    >
      <form onSubmit={submit} className="flex flex-col gap-3" noValidate>
        <FormError message={error} />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <SubmitButton pending={pending} className="mt-3">
          Log in
        </SubmitButton>
      </form>

      <div className="my-5 flex items-center gap-2 text-[11px] text-[#5c34b6]" aria-hidden="true">
        <span className="h-px flex-1 bg-[#5c34b6]" /> or <span className="h-px flex-1 bg-[#5c34b6]" />
      </div>
      <button
        type="button"
        onClick={() => setForm({ ...DEMO_USER })}
        className="flex h-[35px] w-full items-center justify-center gap-2 border border-white/60 text-[14px] font-extrabold transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40"
      >
        <UserRound size={16} aria-hidden="true" />
        Fill demo user
      </button>
      <p className="mt-2 text-center text-[12px] text-[#b591ce]">Fills in a test account so you can try checkout.</p>
    </AuthCard>
  )
}
