import type { HomeBlock, HomeBlockData } from '../types/api'
import { apiGet } from './client'

export async function fetchHomeLayout(signal?: AbortSignal): Promise<HomeBlock[]> {
  const { blocks } = await apiGet<{ blocks: HomeBlock[] }>('/api/home', signal)
  return blocks
}

export function fetchHomeBlock<T>(endpoint: string, signal?: AbortSignal): Promise<HomeBlockData<T>> {
  return apiGet<HomeBlockData<T>>(endpoint, signal)
}
