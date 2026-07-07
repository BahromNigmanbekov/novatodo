export function StatusBadge({ status }) {
  const map = {
    'Not Started': 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
    'In Progress': 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    Completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
  }
  const dot = {
    'Not Started': 'bg-slate-400',
    'In Progress': 'bg-amber-500',
    Completed: 'bg-emerald-500'
  }
  return (
    <span className={`chip ${map[status] || map['Not Started']}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status] || dot['Not Started']}`} />
      {status}
    </span>
  )
}

export function PriorityBadge({ priority }) {
  const map = {
    High: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    Medium: 'bg-accent-100 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300',
    Low: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300'
  }
  return <span className={`chip ${map[priority] || map.Medium}`}>{priority}</span>
}
