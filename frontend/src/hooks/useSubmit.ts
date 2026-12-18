import { useCallback, useState } from 'react'
import { ApiError } from '../api/client'

export function useSubmit() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = useCallback(
    async (action: () => Promise<void>) => {
      if (pending) return
      setPending(true)
      setError(null)
      try {
        await action()
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
      } finally {
        setPending(false)
      }
    },
    [pending],
  )

  return { pending, error, setError, run }
}
