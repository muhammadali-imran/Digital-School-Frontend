// The canonical parent/children cache store lives in @shared/store for the
// same reason as the auth store: shared UI (ChildSelector, Sidebar) needs
// it and must never import from a feature module.
export { useParentStore } from '@shared/store/useParentStore'
