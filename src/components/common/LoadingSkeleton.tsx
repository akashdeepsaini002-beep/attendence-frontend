export default function LoadingSkeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-3xl bg-slate-200/80 dark:bg-slate-700/70 ${className}`} />
}
