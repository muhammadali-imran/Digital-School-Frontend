import { Link } from 'react-router-dom'
import useParent from '@shared/hooks/useParent'
import Avatar from '@shared/components/ui/Avatar'
import EmptyState from '@shared/components/ui/EmptyState'
import Skeleton from '@shared/components/ui/Skeleton'
import PageHeader from '@shared/components/layout/PageHeader'

export default function ChildrenListPage() {
  const { students, activeStudent, selectChild, loading } = useParent()

  return (
    <div className="space-y-6">
      <PageHeader icon="👨‍👩‍👧" title="My Children" description="Students linked to your parent account.">
        <Link
          to="/parents/link"
          className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
        >
          + Link a child
        </Link>
      </PageHeader>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      ) : students.length === 0 ? (
        <EmptyState
          icon="👨‍👩‍👧"
          title="No children linked yet"
          message="Link your child's account to view their courses, attendance, and grades."
          action={{ label: 'Link a child', onClick: () => {} }}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {students.map((student) => (
            <button
              key={student._id}
              onClick={() => selectChild(student)}
              className={`flex items-center gap-4 bg-white rounded-2xl border shadow-sm p-5 text-left transition-shadow hover:shadow-md ${
                activeStudent?._id === student._id ? 'border-blue-300 ring-1 ring-blue-200' : 'border-slate-100'
              }`}
            >
              <Avatar name={student.name} size="lg" />
              <div className="min-w-0">
                <p className="font-semibold text-slate-800">{student.name}</p>
                <p className="text-sm text-slate-400 truncate">{student.email}</p>
                {activeStudent?._id === student._id && (
                  <span className="inline-block mt-1 text-xs font-medium text-blue-600">Currently viewing</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
