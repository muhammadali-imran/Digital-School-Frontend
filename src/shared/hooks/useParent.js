import { useEffect } from 'react'
import { useParentStore } from '@shared/store/useParentStore'
import useAuth from '@shared/hooks/useAuth'

export default function useParent() {
  const { user } = useAuth()
  const store = useParentStore()

  useEffect(() => {
    if (user?.role === 'parent') {
      store.fetchChildren()
    } else {
      store.reset()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  return store
}
