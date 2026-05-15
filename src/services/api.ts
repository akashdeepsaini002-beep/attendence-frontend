import type { AuthUser, DashboardSummary, Student, UserRole } from '../types'
import { attendanceHistory, weeklyAttendance, studentNotifications, studentSummary, topStudents, lowAttendanceAlerts, adminActivity } from '../data/attendance'
import { students } from '../data/students'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface LoginPayload {
  email: string
  password: string
  role: UserRole
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  role: UserRole
}

export async function loginUser(payload: LoginPayload) {
  await sleep(600)
  const user: AuthUser = {
    id: payload.role === 'student' ? 'student-1' : 'admin-1',
    name: payload.role === 'student' ? 'Mina Student' : 'Jordan Admin',
    email: payload.email,
    role: payload.role,
  }
  return { user }
}

export async function registerUser(payload: RegisterPayload) {
  await sleep(700)
  const user: AuthUser = {
    id: `user-${Date.now()}`,
    name: payload.name,
    email: payload.email,
    role: payload.role,
  }
  return { user }
}

export async function getStudentDashboard() {
  await sleep(500)
  return {
    summary: studentSummary,
    weeklyAttendance,
    attendanceHistory,
    notifications: studentNotifications,
  }
}

export async function getAdminDashboard() {
  await sleep(500)
  return {
    summary: [
      { title: 'Total Students', value: '320', subtitle: 'Full student roster' },
      { title: 'Present Today', value: '281', subtitle: 'Marked present' },
      { title: 'Absent Today', value: '39', subtitle: 'Marked absent' },
    ] as DashboardSummary[],
    weeklyAttendance,
    activity: adminActivity,
  }
}

export async function getStudentList() {
  await sleep(500)
  return { students }
}

export async function getReports() {
  await sleep(500)
  return {
    topStudents,
    lowAttendanceAlerts,
    weeklyAttendance,
  }
}

export async function markAttendance(records: Student[]) {
  await sleep(600)
  return { success: true, records }
}

// Future backend integration note:
// Replace mock data with real API calls here when the backend is available.
