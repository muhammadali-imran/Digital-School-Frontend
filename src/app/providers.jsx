import TenantProvider from '@shared/contexts/TenantProvider'
import ThemeProvider from '@shared/contexts/ThemeProvider'
import { ToastProvider } from '@shared/contexts/NotificationContext'

// Tenant must be resolved first: it sets the `x-tenant-slug` header data
// (via localStorage) that the axios interceptor reads on every request,
// before any child component can fire off a network call.
export default function AppProviders({ children }) {
  return (
    <TenantProvider>
      <ThemeProvider>
        <ToastProvider>
          {children}
        </ToastProvider>
      </ThemeProvider>
    </TenantProvider>
  )
}
