import { useContext } from 'react'
import TenantContext from '@shared/contexts/TenantContext'

export default function useTenant() {
  const ctx = useContext(TenantContext)
  if (!ctx) throw new Error('useTenant must be used inside <TenantProvider>')
  return ctx
}
