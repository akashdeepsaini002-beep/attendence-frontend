import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-140px)] max-w-3xl flex-col items-center justify-center gap-8 px-4 text-center text-slate-200 sm:px-6">
      <p className="text-sm uppercase tracking-[0.4em] text-brand-200">404 error</p>
      <h1 className="text-5xl font-semibold text-white sm:text-6xl">Page not found</h1>
      <p className="max-w-xl text-sm leading-7 text-slate-400">The page you are looking for does not exist. Please return to the homepage or choose another route.</p>
      <Link to="/">
        <Button label="Return home" variant="secondary" />
      </Link>
    </div>
  )
}
