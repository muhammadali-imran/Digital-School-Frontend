import { useNotification } from '@shared/hooks/useNotification'
import PageHeader from '@shared/components/layout/PageHeader'
import EmptyState from '@shared/components/ui/EmptyState'
import ErrorState from '@shared/components/ui/ErrorState'
import Skeleton from '@shared/components/ui/Skeleton'

const typeIcon = { info: 'ℹ️', quiz: '❓', assignment: '📝', grade: '📊', system: '🔔' }

export default function NotificationCenterPage() {
  const { notifications, unreadCount, loading, error, refetch, markAsRead, markAllRead } = useNotification()

  return (
    <div className="space-y-6">
      <PageHeader
        icon="🔔"
        title="Notifications"
        description={unreadCount > 0 ? `${unreadCount} unread` : 'You are all caught up.'}
      >
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="px-4 py-2 text-sm font-medium text-violet-600 bg-violet-50 rounded-xl hover:bg-violet-100 transition-colors"
          >
            Mark all read
          </button>
        )}
      </PageHeader>

      {error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : loading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <EmptyState icon="🔔" title="No notifications" message="You're all caught up." />
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => markAsRead(n.id)}
              className={`w-full flex items-start gap-3 text-left bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4 hover:bg-slate-50 transition-colors ${
                !n.read ? 'ring-1 ring-violet-100 bg-violet-50/40' : ''
              }`}
            >
              <span className="text-xl leading-none mt-0.5 shrink-0">{typeIcon[n.type] || '🔔'}</span>
              <div className="min-w-0 flex-1">
                <p className={`text-sm leading-snug ${n.read ? 'text-slate-600' : 'text-slate-800 font-semibold'}`}>
                  {n.title}
                </p>
                {n.body && <p className="text-xs text-slate-500 mt-0.5">{n.body}</p>}
                <p className="text-[11px] text-slate-400 mt-1">{n.time}</p>
              </div>
              {!n.read && <span className="shrink-0 w-2 h-2 rounded-full bg-violet-500 mt-1.5" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
