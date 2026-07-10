import { useState } from 'react'
import TenantContext from './TenantContext'
// Loading component is no longer needed here since resolution is instant!

function resolveTenantSlug() {
  // Priority: explicit override (e.g. set at login) > subdomain > fallback
  const stored = localStorage.getItem('tenant_slug')
  if (stored) return stored

  const host = window.location.hostname.split('.')[0]
  const slug = host && host !== 'localhost' && host !== 'www' ? host : 'default'

  localStorage.setItem('tenant_slug', slug)
  return slug
}

export default function TenantProvider({ children }) {
  // Pass a function to useState. React will only execute this function 
  // once on initial mount, perfectly replacing the empty-dependency useEffect.
  const [tenant, setTenant] = useState(() => ({ slug: resolveTenantSlug() }))

  const setTenantSlug = (slug) => {
    localStorage.setItem('tenant_slug', slug)
    setTenant({ slug })
  }

  return (
    <TenantContext.Provider value={{ tenant, setTenantSlug }}>
      {children}
    </TenantContext.Provider>
  )
}