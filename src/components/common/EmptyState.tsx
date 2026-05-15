export default function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300/90 bg-slate-50/80 p-8 text-center dark:border-slate-600 dark:bg-slate-900/70">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">No data found</p>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  )
}
