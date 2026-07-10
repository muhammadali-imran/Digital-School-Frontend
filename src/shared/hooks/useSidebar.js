import { useSidebarStore } from '@shared/store/useSidebarStore'

export default function useSidebar() {
  return useSidebarStore((s) => ({
    open: s.open,
    toggle: s.toggle,
    setOpen: s.setOpen,
  }))
}
