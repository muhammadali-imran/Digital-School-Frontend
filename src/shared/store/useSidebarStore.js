import { create } from 'zustand'

const STORAGE_KEY = 'sidebar_open'

export const useSidebarStore = create((set) => ({
  open: (() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored !== null ? JSON.parse(stored) : true
  })(),

  toggle: () =>
    set((state) => {
      const next = !state.open
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return { open: next }
    }),

  setOpen: (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    set({ open: value })
  },
}))
