import { useAuthStore } from '../store/useAuthStore'
import { useShallow } from 'zustand/react/shallow'

export default function useAuth() {
  return useAuthStore(
    useShallow((state) => ({
      user: state.user,
      loading: state.loading,
      login: state.login,
      logout: state.logout,
      register: state.register
    }))
  )
}