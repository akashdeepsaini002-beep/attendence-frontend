import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import AttendanceChart from '../../components/charts/AttendanceChart'
import { getStudentDashboard } from '../../services/api'
import type { AttendanceRecord, DashboardSummary, NotificationItem } from '../../types'

export default function StudentDashboard() {
  const [summary, setSummary] = useState<DashboardSummary[]>([])
  const [chartData, setChartData] = useState<{ name: string; present: number; absent: number; late: number }[]>([])
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([])
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    getStudentDashboard().then((data) => {
      if (!mounted) return
      setSummary(data.summary)
      setChartData(data.weeklyAttendance)
      setAttendance(data.attendanceHistory)
      setNotifications(data.notifications)
      setLoading(false)
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200/80 bg-white/90 p-6 shadow-card dark:border-slate-700/70 dark:bg-slate-900/90">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">Student dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Good morning, Mina</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Review your attendance summary and recent activity in one place.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => <LoadingSkeleton key={index} className="h-32" />)
          : summary.map((item) => (
              <Card key={item.title} className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{item.title}</p>
                <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.subtitle}</p>
              </Card>
            ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Card title="Attendance chart">
          {loading ? <LoadingSkeleton className="h-72" /> : <AttendanceChart data={chartData} />}
        </Card>
        <Card title="Notifications">
          {loading ? (
            <LoadingSkeleton className="h-56" />
          ) : notifications.length ? (
            <div className="space-y-4">
              {notifications.map((notice) => (
                <div key={notice.id} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/70">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{notice.title}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{notice.description}</p>
                  <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">{notice.time}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-sm text-slate-500 dark:text-slate-400">No notifications available.</div>
          )}
        </Card>
      </div>

      <Card title="Recent attendance">
        {loading ? (
          <LoadingSkeleton className="h-56" />
        ) : attendance.length ? (
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-700/70">
            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((row) => (
                  <tr key={row.id} className="border-t border-slate-200/80 last:border-0 dark:border-slate-700/70">
                    <td className="px-5 py-4">{row.date}</td>
                    <td className="px-5 py-4">{row.subject}</td>
                    <td className="px-5 py-4 text-slate-900 dark:text-white">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 text-center text-slate-500 dark:text-slate-400">No attendance history available.</div>
        )}
      </Card>
    </div>
  )
}
