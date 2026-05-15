export type UserRole = 'student' | 'teacher' | 'admin'

export interface AuthUser {
  id: string
  name: string
  email: string
  role: UserRole
}

export interface AttendanceRecord {
  id: string
  date: string
  status: 'Present' | 'Absent' | 'Late'
  subject: string
}

export interface Student {
  id: string
  name: string
  grade: string
  status: 'Present' | 'Absent' | 'Late'
  attendancePercent: number
}

export interface NotificationItem {
  id: string
  title: string
  description: string
  time: string
}

export interface DashboardSummary {
  title: string
  value: string
  subtitle: string
}
