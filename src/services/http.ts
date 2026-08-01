import axios from 'axios'

import type { ApiEnvelope, TokenPair } from '../types/models'
import { getAuthToken, getRefreshToken, useAuthStore } from '../store/auth-store'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api/v1',
})

let refreshingPromise: Promise<TokenPair> | null = null

async function refreshToken(): Promise<TokenPair> {
  if (!refreshingPromise) {
    refreshingPromise = axios
      .post<ApiEnvelope<TokenPair>>(`${import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api/v1'}/auth/refresh`, {
        refreshToken: getRefreshToken(),
      })
      .then((response) => response.data.data)
      .finally(() => {
        refreshingPromise = null
      })
  }

  return refreshingPromise
}

api.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const requestConfig = error.config as typeof error.config & { _retry?: boolean }

    if (error.response?.status !== 401 || requestConfig?._retry) {
      return Promise.reject(error)
    }

    const refresh = getRefreshToken()
    if (!refresh) {
      useAuthStore.getState().clearAuth()
      return Promise.reject(error)
    }

    requestConfig._retry = true

    try {
      const nextToken = await refreshToken()
      const currentUser = useAuthStore.getState().user
      if (!currentUser) {
        useAuthStore.getState().clearAuth()
        return Promise.reject(error)
      }

      useAuthStore.getState().setAuth({ user: currentUser, token: nextToken })
      requestConfig.headers.Authorization = `Bearer ${nextToken.accessToken}`
      return api.request(requestConfig)
    } catch (refreshError) {
      useAuthStore.getState().clearAuth()
      return Promise.reject(refreshError)
    }
  },
)

export default api
