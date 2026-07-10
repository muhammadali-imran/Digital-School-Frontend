import { create } from 'zustand'
import api from '@shared/api/axios'

export const useAuthStore = create((set, get) => ({
  user: null,
  loading: !!localStorage.getItem('access_token'),

  init: async () => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      set({ loading: false })
      return
    }
    try {
      const { data } = await api.get('/auth/me/')
      set({ user: data, loading: false })
    } catch {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      set({ user: null, loading: false })
    }
  },

  login: async (email, password) => {
    const { data } = await api.post('/auth/login/', { email, password })
    localStorage.setItem('access_token', data.access)
    localStorage.setItem('refresh_token', data.refresh)
    set({ user: data.user })
    return data.user
  },

  register: async (payload) => {
    const { data } = await api.post('/auth/register/', payload)
    localStorage.setItem('access_token', data.access)
    localStorage.setItem('refresh_token', data.refresh)
    set({ user: data.user })
    return data.user
  },

  logout: () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    set({ user: null })
  },
}))

// Kick off session restore once, at module load — equivalent to the old
// AuthProvider's mount-time effect, without needing a wrapping component.
useAuthStore.getState().init()
