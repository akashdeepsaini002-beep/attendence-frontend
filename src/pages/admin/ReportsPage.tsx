import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import { getReports } from '../../services/api'
import type { Student } from '../../types'
import AttendanceChart from '../../components/charts/AttendanceChart'

export default function ReportsPage() {
  const [topStudents, setTopStudents] = useState<Student[]>([])
  const [lowAttendance, setLowAttendance] = useState<Student[]>([])
  const [chartData, setChartData] = useState<{ name: string; present: number; absent: number; late: number }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getReports().then((data) => {
      setTopStudents(data.topStudents)
      setLowAttendance(data.lowAttendanceAlerts)
      setChartData(data.weeklyAttendance)
      setLoading(false)
    })
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-3">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Top attendance</p>
          {loading ? <LoadingSkeleton className="mt-6 h-48" /> : topStudents.map((student) => (
            <div key={student.id} className="mt-6 rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/80">
              <p className="font-semibold text-slate-900 dark:text-white">{student.name}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{student.grade} · {student.attendancePercent}%</p>
            </div>
          ))}
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Low attendance alerts</p>
          {loading ? <LoadingSkeleton className="mt-6 h-48" /> : lowAttendance.map((student) => (
            <div key={student.id} className="mt-6 rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/80">
              <p className="font-semibold text-slate-900 dark:text-white">{student.name}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{student.grade} · {student.attendancePercent}%</p>
            </div>
          ))}
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Attendance trend</p>
          {loading ? <LoadingSkeleton className="mt-6 h-48" /> : <AttendanceChart data={chartData} />}
        </Card>
      </div>
    </div>
  )
}
