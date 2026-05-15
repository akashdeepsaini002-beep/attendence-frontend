import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AuthLayout from '../../layouts/AuthLayout'
import Button from '../../components/common/Button'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login, loading } = useAuth()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    try {
      await login(email, password, 'student')
      navigate('/student')
    } catch (reason) {
      setError('Unable to sign in. Please try again.')
      console.error(reason)
    }
  }

  const handleDemo = async (role: 'student' | 'teacher') => {
    setError('')
    try {
      await login(`${role}@school.com`, 'password', role === 'student' ? 'student' : 'admin')
      navigate(role === 'student' ? '/student' : '/admin')
    } catch {
      setError('Unable to sign in with demo credentials.')
    }
  }

  return (
    <AuthLayout>
      <div className="mx-auto max-w-2xl rounded-[32px] border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-black/20 sm:p-10">
        <div className="mb-8">
          <p className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">Welcome back</p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white">Sign in to continue</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">You can use demo login buttons if you want to preview the dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <label className="block rounded-3xl border border-slate-800 bg-slate-900/90 p-4 focus-within:border-brand-500">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <Mail className="h-4 w-4" /> Email address
            </div>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full border-none bg-transparent text-white outline-none placeholder:text-slate-500"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block rounded-3xl border border-slate-800 bg-slate-900/90 p-4 focus-within:border-brand-500">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <Lock className="h-4 w-4" /> Password
            </div>
            <div className="flex items-center gap-3">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full border-none bg-transparent text-white outline-none placeholder:text-slate-500"
                placeholder="Enter your password"
                required
              />
              <button type="button" onClick={() => setShowPassword((current) => !current)} className="text-slate-400 hover:text-white">
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </label>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-brand-500" />
              Remember me
            </label>
            <Link to="/register" className="text-sm font-semibold text-brand-300 hover:text-brand-100">Create account</Link>
          </div>

          {error ? <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-700">{error}</div> : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button label={loading ? 'Signing in...' : 'Sign in'} type="submit" className="w-full sm:w-auto" />
            <div className="flex gap-3">
              <Button label="Student demo" type="button" variant="secondary" onClick={() => handleDemo('student')} />
              <Button label="Teacher demo" type="button" variant="ghost" onClick={() => handleDemo('teacher')} />
            </div>
          </div>
        </form>
      </div>
    </AuthLayout>
  )
}
