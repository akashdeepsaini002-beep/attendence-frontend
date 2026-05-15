import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import EmptyState from '../../components/common/EmptyState'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import { getStudentDashboard } from '../../services/api'
import type { NotificationItem } from '../../types'

export default function StudentNotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStudentDashboard().then((data) => {
      setNotifications(data.notifications)
      setLoading(false)
    })
  }, [])

  return (
    <Card title="Notifications">
      {loading ? (
        <LoadingSkeleton className="h-64" />
      ) : notifications.length ? (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification.id} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/80 dark:bg-slate-950/80">
              <p className="font-semibold text-slate-900 dark:text-white">{notification.title}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{notification.description}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">{notification.time}</p>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="No notifications" description="You will see new updates here when attendance changes." />
      )}
    </Card>
  )
}
