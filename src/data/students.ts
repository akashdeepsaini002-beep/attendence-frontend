import type { Student } from '../types'

export const students: Student[] = [
  { id: 's1', name: 'Mina Student', grade: 'Grade 10', status: 'Present', attendancePercent: 92 },
  { id: 's2', name: 'Riya Kumar', grade: 'Grade 10', status: 'Absent', attendancePercent: 87 },
  { id: 's3', name: 'Ayaan Shah', grade: 'Grade 11', status: 'Present', attendancePercent: 96 },
  { id: 's4', name: 'Sara Ali', grade: 'Grade 9', status: 'Late', attendancePercent: 80 },
]

export const classOptions = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']
