import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <header className="mb-8 flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold text-white">AttendancePro</Link>
          <div className="text-sm text-slate-400">No backend required yet</div>
        </header>
        {children}
      </div>
    </div>
  )
}
