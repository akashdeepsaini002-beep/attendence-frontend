import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Topbar from '../components/layout/Topbar'

export default function MainLayout() {
  const [openSidebar, setOpenSidebar] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar isOpen={openSidebar} onClose={() => setOpenSidebar(false)} />
      <div className="md:pl-72">
        <Topbar onMenuClick={() => setOpenSidebar(true)} />
        <main className="min-h-[calc(100vh-96px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
