import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router'
import { AuthCard } from '../components/auth/AuthCard'
import { FormError } from '../components/auth/FormError'
import { SubmitButton } from '../components/auth/SubmitButton'
import { TextField } from '../components/auth/TextField'
import { useAuth } from '../context/authContext'
import { useSubmit } from '../hooks/useSubmit'
import { safeNext } from '../lib/redirect'

const MIN_PASSWORD = 8

export function RegisterPage() {
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const next = safeNext(searchParams.get('next'))
  const [form, setForm] = useState({ email: '', password: '', displayName: '' })
  const { pending, error, setError, run } = useSubmit()

  if (user) return <Navigate to={next} replace />

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (form.password.length < MIN_PASSWORD) {
      setError(`Password must be at least ${MIN_PASSWORD} characters long.`)
      return
    }
    void run(async () => {
      await register(form.email, form.password, form.displayName)
      navigate(next, { replace: true })
    })
  }

  return (
    <AuthCard
      title="Create account"
      prompt="Already have an account?"
      linkLabel="Login"
      linkTo={`/login?next=${encodeURIComponent(next)}`}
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
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD}
          hint={`At least ${MIN_PASSWORD} characters.`}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <TextField
          label="Display name (optional)"
          autoComplete="nickname"
          maxLength={60}
          value={form.displayName}
          onChange={(e) => setForm({ ...form, displayName: e.target.value })}
        />
        <SubmitButton pending={pending} className="mt-3">
          Continue with email
        </SubmitButton>
      </form>
      <p className="mt-6 text-[12px] leading-[18px] font-extrabold">
        By creating an account I confirm I am at least 16 and understand this is a demo store: payments are
        simulated and keys are not real.
      </p>
    </AuthCard>
  )
}
