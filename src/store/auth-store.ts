import { create } from 'zustand'

import type { Employee, TokenPair, UserRole } from '../types/models'

interface AuthState {
  user: Employee | null
  token: TokenPair | null
  initialized: boolean
  setAuth: (payload: { user: Employee; token: TokenPair }) => void
  clearAuth: () => void
  restore: () => void
  updateUser: (user: Employee) => void
}

const STORAGE_KEY = 'eform-auth'

function writeStorage(user: Employee | null, token: TokenPair | null): void {
  if (!user || !token) {
    localStorage.removeItem(STORAGE_KEY)
    return
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }))
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  initialized: false,
  setAuth: ({ user, token }) => {
    writeStorage(user, token)
    set({ user, token, initialized: true })
  },
  clearAuth: () => {
    writeStorage(null, null)
    set({ user: null, token: null, initialized: true })
  },
  restore: () => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      set({ initialized: true })
      return
    }

    try {
      const parsed = JSON.parse(raw) as { user: Employee; token: TokenPair }
      set({ user: parsed.user, token: parsed.token, initialized: true })
    } catch {
      localStorage.removeItem(STORAGE_KEY)
      set({ initialized: true })
    }
  },
  updateUser: (user) => {
    set((state) => {
      writeStorage(user, state.token)
      return { user }
    })
  },
}))

export function getAuthToken(): string | null {
  return useAuthStore.getState().token?.accessToken ?? null
}

export function getRefreshToken(): string | null {
  return useAuthStore.getState().token?.refreshToken ?? null
}

export function getCurrentRole(): UserRole | null {
  return useAuthStore.getState().user?.role ?? null
}
