import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider'
import ProtectedRoute from './routes/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/public/HomePage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import NotFoundPage from './pages/public/NotFoundPage'
import StudentDashboard from './pages/student/StudentDashboard'
import AttendanceHistoryPage from './pages/student/AttendanceHistoryPage'
import StudentNotificationsPage from './pages/student/StudentNotificationsPage'
import StudentProfilePage from './pages/student/StudentProfilePage'
import AdminDashboard from './pages/admin/AdminDashboard'
import MarkAttendancePage from './pages/admin/MarkAttendancePage'
import ManageStudentsPage from './pages/admin/ManageStudentsPage'
import ReportsPage from './pages/admin/ReportsPage'
import AdminProfilePage from './pages/admin/AdminProfilePage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/student" element={<MainLayout />}>
              <Route index element={<StudentDashboard />} />
              <Route path="attendance" element={<AttendanceHistoryPage />} />
              <Route path="notifications" element={<StudentNotificationsPage />} />
              <Route path="profile" element={<StudentProfilePage />} />
            </Route>

            <Route path="/admin" element={<MainLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="mark-attendance" element={<MarkAttendancePage />} />
              <Route path="manage-students" element={<ManageStudentsPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="profile" element={<AdminProfilePage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
