import type { AttendanceRecord, DashboardSummary, NotificationItem, Student } from '../types'

export const studentSummary: DashboardSummary[] = [
  { title: 'Attendance', value: '92%', subtitle: 'Average this week' },
  { title: 'Present', value: '18', subtitle: 'Days attended' },
  { title: 'Absent', value: '2', subtitle: 'Days missed' },
]

export const weeklyAttendance = [
  { name: 'Mon', present: 9, absent: 1, late: 0 },
  { name: 'Tue', present: 8, absent: 2, late: 1 },
  { name: 'Wed', present: 9, absent: 1, late: 0 },
  { name: 'Thu', present: 10, absent: 0, late: 0 },
  { name: 'Fri', present: 9, absent: 1, late: 0 },
]

export const attendanceHistory: AttendanceRecord[] = [
  { id: 'h1', date: '2026-05-14', status: 'Present', subject: 'Mathematics' },
  { id: 'h2', date: '2026-05-13', status: 'Absent', subject: 'English' },
  { id: 'h3', date: '2026-05-12', status: 'Present', subject: 'Science' },
  { id: 'h4', date: '2026-05-11', status: 'Late', subject: 'History' },
]

export const studentNotifications: NotificationItem[] = [
  { id: 'n1', title: 'Attendance marks updated', description: 'Your attendance was updated for this week.', time: '2h ago' },
  { id: 'n2', title: 'School assembly reminder', description: 'Don’t forget the morning assembly on Friday.', time: '1 day ago' },
]

export const adminActivity = [
  { id: 'a1', title: 'Attendance saved for Grade 10', description: '31 students were marked present today.', time: '3h ago' },
  { id: 'a2', title: 'New student added', description: 'A new student record was created in Grade 9.', time: '1 day ago' },
]

export const topStudents: Student[] = [
  { id: 's1', name: 'Ayesha Patel', grade: 'Grade 10', status: 'Present', attendancePercent: 98 },
  { id: 's2', name: 'Sam Brooks', grade: 'Grade 11', status: 'Present', attendancePercent: 95 },
]

export const lowAttendanceAlerts: Student[] = [
  { id: 's3', name: 'Nina Garcia', grade: 'Grade 9', status: 'Absent', attendancePercent: 68 },
  { id: 's4', name: 'Rohit Singh', grade: 'Grade 10', status: 'Late', attendancePercent: 72 },
]
