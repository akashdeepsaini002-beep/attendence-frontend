import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AuthLayout from '../../layouts/AuthLayout'
import Button from '../../components/common/Button'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<'student' | 'admin'>('student')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { register, loading } = useAuth()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setError('')
    try {
      await register(name, email, password, role)
      navigate(role === 'student' ? '/student' : '/admin')
    } catch (reason) {
      setError('Unable to create account. Please try again.')
      console.error(reason)
    }
  }

  return (
    <AuthLayout>
      <div className="mx-auto max-w-2xl rounded-[32px] border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-black/20 sm:p-10">
        <div className="mb-8">
          <p className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">Create account</p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white">Register for AttendancePro</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Start with a frontend-only experience and connect the backend later.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 focus-within:border-brand-500">
            <span className="text-sm font-semibold text-slate-300">Full name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-3 w-full border-none bg-transparent text-white outline-none placeholder:text-slate-500"
              placeholder="Your full name"
              required
            />
          </label>

          <label className="block rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 focus-within:border-brand-500">
            <span className="text-sm font-semibold text-slate-300">Email address</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-3 w-full border-none bg-transparent text-white outline-none placeholder:text-slate-500"
              placeholder="you@example.com"
              required
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 focus-within:border-brand-500">
              <span className="text-sm font-semibold text-slate-300">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-3 w-full border-none bg-transparent text-white outline-none placeholder:text-slate-500"
                placeholder="Create password"
                required
              />
            </label>

            <label className="block rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 focus-within:border-brand-500">
              <span className="text-sm font-semibold text-slate-300">Confirm password</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="mt-3 w-full border-none bg-transparent text-white outline-none placeholder:text-slate-500"
                placeholder="Repeat password"
                required
              />
            </label>
          </div>

          <label className="block rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 focus-within:border-brand-500">
            <span className="text-sm font-semibold text-slate-300">Role</span>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as 'student' | 'admin')}
              className="mt-3 w-full border-none bg-transparent text-white outline-none"
            >
              <option value="student">Student</option>
              <option value="admin">Teacher / Admin</option>
            </select>
          </label>

          {error ? <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-700">{error}</div> : null}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button label={loading ? 'Creating account...' : 'Create account'} type="submit" className="w-full sm:w-auto" />
            <Link to="/login" className="text-sm font-semibold text-brand-300 hover:text-brand-100">Already have an account?</Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  )
}
