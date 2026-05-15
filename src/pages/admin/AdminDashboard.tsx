import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import AttendanceChart from '../../components/charts/AttendanceChart'
import { getAdminDashboard } from '../../services/api'
import type { DashboardSummary } from '../../types'

export default function AdminDashboard() {
  const [summary, setSummary] = useState<DashboardSummary[]>([])
  const [activity, setActivity] = useState<{ id: string; title: string; description: string; time: string }[]>([])
  const [chartData, setChartData] = useState<{ name: string; present: number; absent: number; late: number }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAdminDashboard().then((data) => {
      setSummary(data.summary)
      setChartData(data.weeklyAttendance)
      setActivity(data.activity)
      setLoading(false)
    })
  }, [])

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200/80 bg-white/90 p-6 shadow-card dark:border-slate-700/70 dark:bg-slate-900/90">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">Admin dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Attendance overview</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Monitor students, attendance trends, and daily activity.</p>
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
        <Card title="Attendance analytics">
          {loading ? <LoadingSkeleton className="h-72" /> : <AttendanceChart data={chartData} />}
        </Card>
        <Card title="Recent activity">
          {loading ? (
            <LoadingSkeleton className="h-72" />
          ) : (
            <div className="space-y-4">
              {activity.map((item) => (
                <div key={item.id} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/80">
                  <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">{item.time}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
