import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import Toast from '../../components/common/Toast'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import { getStudentList, markAttendance } from '../../services/api'
import type { Student } from '../../types'

export default function MarkAttendancePage() {
  const [students, setStudents] = useState<Student[]>([])
  const [filter, setFilter] = useState('')
  const [activeClass, setActiveClass] = useState('Grade 10')
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    getStudentList().then((result) => {
      setStudents(result.students)
      setLoading(false)
    })
  }, [])

  const filteredStudents = useMemo(
    () => students.filter((student) => student.grade.includes(activeClass) && student.name.toLowerCase().includes(filter.toLowerCase())),
    [students, filter, activeClass],
  )

  const updateStatus = (id: string, status: Student['status']) => {
    setStudents((current) => current.map((student) => (student.id === id ? { ...student, status } : student)))
  }

  const handleSave = async () => {
    setSaved(false)
    await markAttendance(students)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      {saved ? <Toast message="Attendance saved successfully." type="success" /> : null}
      <Card title="Mark attendance">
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
          <select
            value={activeClass}
            onChange={(event) => setActiveClass(event.target.value)}
            className="rounded-3xl border border-slate-200/80 bg-white px-4 py-4 text-sm text-slate-900 outline-none dark:border-slate-700/80 dark:bg-slate-900 dark:text-white"
          >
            <option>Grade 9</option>
            <option>Grade 10</option>
            <option>Grade 11</option>
            <option>Grade 12</option>
          </select>
        </div>

        {loading ? (
          <LoadingSkeleton className="mt-6 h-72" />
        ) : filteredStudents.length ? (
          <div className="mt-6 space-y-4">
            {filteredStudents.map((student) => (
              <div key={student.id} className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/80 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-white">{student.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{student.grade}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['Present', 'Absent', 'Late'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updateStatus(student.id, status)}
                      className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${student.status === status ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'}`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex justify-end">
              <Button label="Save attendance" onClick={handleSave} />
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-slate-300/80 bg-slate-50 p-8 text-center dark:border-slate-700/80 dark:bg-slate-950/80">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">No students found</p>
          </div>
        )}
      </Card>
    </div>
  )
}
