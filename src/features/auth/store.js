// The canonical session store lives in @shared/store because it's consumed
// by shared, cross-cutting UI (Sidebar, TopBar, ProtectedRoute, RoleGate)
// that must never reach into a feature's internals. This file is kept as
// the auth feature's own convenience re-export.
export { useAuthStore } from '@shared/store/useAuthStore'
