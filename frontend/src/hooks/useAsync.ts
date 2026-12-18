import { useCallback, useEffect, useRef, useState } from 'react'

export interface AsyncState<T> {
  data: T | null
  error: Error | null
  loading: boolean
  reload: () => void
}

interface Settled<T> {
  requestKey: string
  data: T | null
  error: Error | null
}

export function useAsync<T>(loader: (signal: AbortSignal) => Promise<T>, key: string): AsyncState<T> {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<Settled<T>>({ requestKey: '', data: null, error: null })
  const requestKey = `${key}#${attempt}`

  const loaderRef = useRef(loader)
  useEffect(() => {
    loaderRef.current = loader
  })

  useEffect(() => {
    const controller = new AbortController()
    loaderRef.current(controller.signal).then(
      (data) => setSettled({ requestKey, data, error: null }),
      (err: unknown) => {
        if (controller.signal.aborted) return
        const error = err instanceof Error ? err : new Error(String(err))
        setSettled((prev) => ({ requestKey, data: prev.data, error }))
      },
    )
    return () => controller.abort()
  }, [requestKey])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])
  const current = settled.requestKey === requestKey

  return {
    data: settled.data,
    error: current ? settled.error : null,
    loading: !current,
    reload,
  }
}
