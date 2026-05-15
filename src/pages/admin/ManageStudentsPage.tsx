import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import Card from '../../components/common/Card'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import Button from '../../components/common/Button'
import { getStudentList } from '../../services/api'
import type { Student } from '../../types'

export default function ManageStudentsPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStudentList().then((result) => {
      setStudents(result.students)
      setLoading(false)
    })
  }, [])

  const filteredStudents = students.filter((student) => student.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">Student management</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Manage student records</h1>
        </div>
        <Button label="Add student" />
      </div>

      <Card>
        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-slate-400" />
            <input
              className="w-full rounded-3xl border border-slate-200/80 bg-slate-50 px-12 py-4 text-sm text-slate-900 outline-none dark:border-slate-700/80 dark:bg-slate-900 dark:text-white"
              placeholder="Search students"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <LoadingSkeleton className="mt-6 h-72" />
        ) : filteredStudents.length ? (
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-700/70">
            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Grade</th>
                  <th className="px-5 py-4">Attendance</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-t border-slate-200/80 last:border-0 dark:border-slate-700/70">
                    <td className="px-5 py-4 text-slate-950 dark:text-white">{student.name}</td>
                    <td className="px-5 py-4">{student.grade}</td>
                    <td className="px-5 py-4">{student.attendancePercent}%</td>
                    <td className="px-5 py-4">{student.status}</td>
                    <td className="px-5 py-4 space-x-2 text-sm">
                      <button className="rounded-2xl bg-brand-600 px-3 py-2 text-white transition hover:bg-brand-700">Edit</button>
                      <button className="rounded-2xl bg-slate-200 px-3 py-2 text-slate-700 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-slate-300/80 bg-slate-50 p-8 text-center dark:border-slate-700/80 dark:bg-slate-950/80">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">No students match your search.</p>
          </div>
        )}
      </Card>
    </div>
  )
}
