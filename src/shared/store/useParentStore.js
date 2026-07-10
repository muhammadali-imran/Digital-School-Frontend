import { create } from 'zustand'
import api from '@shared/api/axios'

export const useParentStore = create((set, get) => ({
  students: [],
  activeStudent: null,
  loading: false,

  fetchChildren: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/parents/children')
      const results = data?.results || []
      set({ students: results })

      const savedId = localStorage.getItem('active_student_id')
      const match = results.find((c) => c._id === savedId)
      if (match) {
        set({ activeStudent: match })
      } else if (results.length > 0) {
        localStorage.setItem('active_student_id', results[0]._id)
        set({ activeStudent: results[0] })
      }
    } catch (err) {
      console.error('Failed to load linked children:', err)
    } finally {
      set({ loading: false })
    }
  },

  // No reload: selecting a child is just a state update. Any consumer
  // (e.g. useApi hooks keyed on activeStudent._id) re-fetches reactively
  // because the store value they depend on has changed.
  selectChild: (student) => {
    if (student) {
      localStorage.setItem('active_student_id', student._id)
    } else {
      localStorage.removeItem('active_student_id')
    }
    set({ activeStudent: student })
  },

  linkChild: async (email) => {
    const { data } = await api.post('/parents/link', { email })
    await get().fetchChildren()
    return data.data
  },

  reset: () => {
    localStorage.removeItem('active_student_id')
    set({ students: [], activeStudent: null })
  },
}))
