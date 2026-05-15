import { Bell, BookOpen, Grid, ListChecks, PieChart, UserCircle2, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const studentLinks = [
  { label: 'Dashboard', to: '/student', icon: Grid },
  { label: 'Attendance', to: '/student/attendance', icon: ListChecks },
  { label: 'Notifications', to: '/student/notifications', icon: Bell },
  { label: 'Profile', to: '/student/profile', icon: UserCircle2 },
]

const adminLinks = [
  { label: 'Dashboard', to: '/admin', icon: Grid },
  { label: 'Mark Attendance', to: '/admin/mark-attendance', icon: ListChecks },
  { label: 'Manage Students', to: '/admin/manage-students', icon: Users },
  { label: 'Reports', to: '/admin/reports', icon: PieChart },
  { label: 'Profile', to: '/admin/profile', icon: UserCircle2 },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user } = useAuth()
  const links = user?.role === 'student' ? studentLinks : adminLinks

  return (
    <aside className={`fixed inset-y-0 left-0 z-20 w-72 overflow-y-auto border-r border-slate-200/80 bg-white/95 px-5 py-8 shadow-card backdrop-blur-xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950/95 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-100 text-brand-700 dark:bg-brand-900/20 dark:text-brand-200">
          <BookOpen className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Attendance</p>
          <p className="font-semibold text-slate-900 dark:text-white">Management</p>
        </div>
      </div>

      <nav className="space-y-1">
        {links.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className="flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
