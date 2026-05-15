import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import EmptyState from '../../components/common/EmptyState'
import { getStudentDashboard } from '../../services/api'
import type { AttendanceRecord } from '../../types'

export default function AttendanceHistoryPage() {
  const [history, setHistory] = useState<AttendanceRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStudentDashboard().then((data) => {
      setHistory(data.attendanceHistory)
      setLoading(false)
    })
  }, [])

  return (
    <div className="space-y-6">
      <Card title="Attendance history">
        {loading ? (
          <LoadingSkeleton className="h-72" />
        ) : history.length ? (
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
                {history.map((record) => (
                  <tr key={record.id} className="border-t border-slate-200/80 last:border-0 dark:border-slate-700/70">
                    <td className="px-5 py-4">{record.date}</td>
                    <td className="px-5 py-4">{record.subject}</td>
                    <td className="px-5 py-4 text-slate-900 dark:text-white">{record.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No attendance records" description="Once your attendance is recorded, it will appear here." />
        )}
      </Card>
    </div>
  )
}
