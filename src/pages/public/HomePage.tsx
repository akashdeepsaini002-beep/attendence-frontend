import { ArrowRight, BadgeCheck, Clock3, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  { title: 'Easy attendance tracking', description: 'Quickly see attendance status and trends with a modern dashboard.', icon: BadgeCheck },
  { title: 'Student and admin views', description: 'Separate workflows for students and teachers with secure navigation.', icon: ShieldCheck },
  { title: 'Responsive design', description: 'Optimized for mobile and desktop so every user can stay connected.', icon: Clock3 },
]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl">
      <section className="grid gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">Attendance management</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Modern attendance tools for students and teachers.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Build better attendance habits, access live reports, and prepare for future backend integration with a clean React + Tailwind frontend.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/login" className="inline-flex items-center justify-center rounded-3xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/10 transition hover:bg-brand-700">Get Started</Link>
            <Link to="/register" className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">Create account</Link>
          </div>
        </div>
        <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="space-y-6">
            <div className="rounded-3xl bg-slate-950/80 p-6 text-slate-200 shadow-sm">
              <p className="text-sm uppercase tracking-[0.2em] text-brand-200">Live dashboard</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">Student and admin analytics.</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">Designed for future API integration and real attendance workflows.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/85 p-5">
                <p className="text-sm uppercase text-slate-400">Total students</p>
                <p className="mt-4 text-3xl font-semibold text-white">320</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/85 p-5">
                <p className="text-sm uppercase text-slate-400">Today present</p>
                <p className="mt-4 text-3xl font-semibold text-white">281</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <article key={feature.title} className="rounded-3xl border border-white/5 bg-white/5 p-6 transition hover:border-brand-500/40 hover:bg-slate-900/90">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-500/10 text-brand-300">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{feature.description}</p>
            </article>
          )
        })}
      </section>

      <section className="mt-12 rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-brand-200">Why AttendancePro</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">A clean, deployable dashboard ready for GitHub and Vercel.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">The frontend is built with reusable components, modular structure, and mock services so the backend can plug in later.</p>
          </div>
          <Link to="/register" className="inline-flex items-center gap-2 rounded-3xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-700">
            Start free trial <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
