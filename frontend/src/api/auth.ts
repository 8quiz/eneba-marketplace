import type { AuthResult, User } from '../types/api'
import { apiGet, apiPost } from './client'

export function login(email: string, password: string) {
  return apiPost<AuthResult>('/api/auth/login', { email, password })
}

export function register(email: string, password: string, displayName: string) {
  return apiPost<AuthResult>('/api/auth/register', { email, password, displayName })
}

export function fetchMe(signal?: AbortSignal) {
  return apiGet<User>('/api/auth/me', signal)
}
