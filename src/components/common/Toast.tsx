interface ToastProps {
  message: string
  type?: 'success' | 'info' | 'error'
}

const toastColors: Record<string, string> = {
  success: 'bg-emerald-500/10 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200',
  info: 'bg-sky-500/10 text-sky-700 border-sky-200 dark:bg-sky-500/10 dark:text-sky-200',
  error: 'bg-rose-500/10 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-200',
}

export default function Toast({ message, type = 'info' }: ToastProps) {
  return (
    <div className={`rounded-3xl border p-4 text-sm font-medium shadow-card ${toastColors[type]}`}>
      {message}
    </div>
  )
}
