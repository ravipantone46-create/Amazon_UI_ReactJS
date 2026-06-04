export default function Skeleton() {
  return (
    <div className="animate-pulse rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
      <div className="h-56 rounded-md bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-5 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-2 h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-6 h-10 rounded bg-slate-200 dark:bg-slate-800" />
    </div>
  )
}
