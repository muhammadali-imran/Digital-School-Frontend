import { NavLink, useParams } from 'react-router-dom'

const TABS = [
  { to: (id) => `/courses/${id}`, label: 'Overview', end: true },
  { to: (id) => `/courses/${id}/attendance`, label: 'Attendance' },
]

/**
 * Sub-navigation tabs shown across a single course's studio pages
 * (overview, attendance, …). Lives inside the `course` feature and is only
 * reachable through the feature's public barrel (`@features/course`).
 *
 * <CourseTabs />
 */
export default function CourseTabs() {
  const { id } = useParams()

  return (
    <div className="border-b border-slate-200">
      <nav className="-mb-px flex gap-1" role="tablist">
        {TABS.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to(id)}
            end={tab.end}
            className={({ isActive }) =>
              `px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                isActive
                  ? 'border-violet-600 text-violet-700'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
