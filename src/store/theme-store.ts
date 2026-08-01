import { create } from 'zustand'

type ThemeMode = 'light' | 'dark'

interface ThemeState {
  mode: ThemeMode
  toggle: () => void
  initialize: () => void
}

const STORAGE_KEY = 'eform-theme'

function applyMode(mode: ThemeMode): void {
  document.documentElement.classList.toggle('dark', mode === 'dark')
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: 'light',
  toggle: () => {
    const nextMode = get().mode === 'light' ? 'dark' : 'light'
    localStorage.setItem(STORAGE_KEY, nextMode)
    applyMode(nextMode)
    set({ mode: nextMode })
  },
  initialize: () => {
    const nextMode = (localStorage.getItem(STORAGE_KEY) as ThemeMode | null) ?? 'light'
    applyMode(nextMode)
    set({ mode: nextMode })
  },
}))
