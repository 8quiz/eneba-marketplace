import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as authApi from '../api/auth'
import { setAuthToken } from '../api/client'
import type { AuthResult, User } from '../types/api'
import { AuthContext, type AuthContextValue } from './authContext'

const TOKEN_KEY = 'eneba.token'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(() => localStorage.getItem(TOKEN_KEY) !== null)

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setAuthToken(null)
    setUser(null)
  }, [])

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) return
    setAuthToken(token)
    const controller = new AbortController()
    authApi
      .fetchMe(controller.signal)
      .then(setUser)
      .catch(() => {
        if (!controller.signal.aborted) logout()
      })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [logout])

  const startSession = useCallback((result: AuthResult) => {
    localStorage.setItem(TOKEN_KEY, result.token)
    setAuthToken(result.token)
    setUser(result.user)
  }, [])

  const login = useCallback(
    async (email: string, password: string) => startSession(await authApi.login(email, password)),
    [startSession],
  )

  const register = useCallback(
    async (email: string, password: string, displayName: string) =>
      startSession(await authApi.register(email, password, displayName)),
    [startSession],
  )

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, login, register, logout }),
    [user, loading, login, register, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
