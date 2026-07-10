import { useEffect, useRef } from 'react'
import { Outlet } from 'react-router-dom'
import LocomotiveScroll from 'locomotive-scroll'
import 'locomotive-scroll/dist/locomotive-scroll.css'
import Sidebar from '@/shared/components/ui/Sidebar'
import useSidebar from '@shared/hooks/useSidebar'

// MainLayout is the outermost root canvas for every authenticated (dashboard)
// route in the app. Locomotive Scroll is initialised exactly once here, and
// nowhere else, so it never fights Tailwind/GSAP for control of the DOM.
export default function MainLayout() {
  const { open } = useSidebar()
  const scrollContainerRef = useRef(null)
  const mainRef = useRef(null)
  const locoRef = useRef(null)

  // Init / teardown Locomotive Scroll on the root scroll container.
  useEffect(() => {
    if (!scrollContainerRef.current) return

    // smooth: false — the dashboard leans heavily on `position: sticky`
    // (TopBar, table headers, ActionBar). Locomotive's transform-based
    // smooth mode would hijack the scroll container and break every one
    // of those, so we keep it in native-scroll mode: it still gives us a
    // single source of truth for scroll progress/classes without taking
    // over layout from Tailwind/GSAP.
    locoRef.current = new LocomotiveScroll({
      el: scrollContainerRef.current,
      smooth: false,
    })

    return () => {
      locoRef.current?.destroy()
      locoRef.current = null
    }
  }, [])

  // Re-measure whenever dashboard content changes height (data loads,
  // tables expand, modals mount, sidebar collapses, etc.) so Locomotive's
  // internal scroll-height cache never goes stale.
  useEffect(() => {
    if (!mainRef.current) return
    const observer = new ResizeObserver(() => {
      locoRef.current?.update()
    })
    observer.observe(mainRef.current)
    return () => observer.disconnect()
  }, [])

  // Sidebar open/close changes layout width — trigger an explicit update
  // once the collapse/expand transition settles.
  useEffect(() => {
    const id = setTimeout(() => locoRef.current?.update(), 320)
    return () => clearTimeout(id)
  }, [open])

  return (
    <div
      ref={scrollContainerRef}
      data-scroll-container
      className="min-h-screen bg-slate-50 flex"
    >
      <Sidebar />
      {/* Main content shifts right based on sidebar state */}
      <div
        className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ${
          open ? 'lg:ml-64' : 'lg:ml-16'
        }`}
      >
        <main ref={mainRef} data-scroll-section className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
