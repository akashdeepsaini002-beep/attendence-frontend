import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'

export default function StudentProfilePage() {
  const { user } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSave = () => {
    setMessage('Profile changes are saved locally for demo purposes.')
  }

  return (
    <div className="space-y-6">
      <Card title="Profile settings">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-700/80 dark:bg-slate-900/90">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-600 text-4xl font-semibold text-white">{user?.name.charAt(0)}</div>
            <div className="mt-6 space-y-2 text-center">
              <p className="text-lg font-semibold text-slate-950 dark:text-white">{user?.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user?.role === 'student' ? 'Student account' : 'Admin account'}</p>
            </div>
          </div>
          <div className="space-y-5">
            <label className="block rounded-3xl border border-slate-200/80 bg-white p-4 dark:border-slate-700/80 dark:bg-slate-900/90">
              <span className="text-sm text-slate-500 dark:text-slate-400">Full name</span>
              <input className="mt-3 w-full bg-transparent text-slate-950 outline-none dark:text-white" value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label className="block rounded-3xl border border-slate-200/80 bg-white p-4 dark:border-slate-700/80 dark:bg-slate-900/90">
              <span className="text-sm text-slate-500 dark:text-slate-400">Email address</span>
              <input type="email" className="mt-3 w-full bg-transparent text-slate-950 outline-none dark:text-white" value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label className="block rounded-3xl border border-slate-200/80 bg-white p-4 dark:border-slate-700/80 dark:bg-slate-900/90">
              <span className="text-sm text-slate-500 dark:text-slate-400">Change password</span>
              <input type="password" className="mt-3 w-full bg-transparent text-slate-950 outline-none dark:text-white" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="New password" />
            </label>
            <div className="flex items-center justify-between gap-4">
              <Button label="Save changes" onClick={handleSave} />
              <p className="text-sm text-slate-500 dark:text-slate-400">Demo mode only</p>
            </div>
            {message ? <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">{message}</p> : null}
          </div>
        </div>
      </Card>
    </div>
  )
}
