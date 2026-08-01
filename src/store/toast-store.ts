import { create } from 'zustand'

export interface ToastItem {
  id: string
  title: string
  variant?: 'success' | 'error'
}

interface ToastState {
  items: ToastItem[]
  push: (item: Omit<ToastItem, 'id'>) => void
  remove: (id: string) => void
}

export const useToastStore = create<ToastState>((set) => ({
  items: [],
  push: (item) => {
    const id = crypto.randomUUID()
    set((state) => ({ items: [...state.items, { ...item, id }] }))
    window.setTimeout(() => {
      set((state) => ({ items: state.items.filter((toast) => toast.id !== id) }))
    }, 3000)
  },
  remove: (id) => set((state) => ({ items: state.items.filter((toast) => toast.id !== id) })),
}))
