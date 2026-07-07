import { StatusBadge } from '../common/Badges'
import { formatDateLabel, formatTimeLabel } from '../../utils/dateUtils'
import { HiOutlineClipboardList } from 'react-icons/hi'

export default function RecentActivity({ tasks }) {
  const recent = [...tasks].slice(-6).reverse()

  return (
    <div className="card p-5">
      <h3 className="mb-3 font-display text-base font-bold">So'nggi faoliyat</h3>
      {recent.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-8 text-center text-slate-400">
          <HiOutlineClipboardList className="h-8 w-8" />
          <p className="text-sm">Hali vazifalar yo'q</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {recent.map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-3 border-b border-slate-50 pb-3 last:border-0 last:pb-0 dark:border-white/5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{t.title}</p>
                <p className="text-xs text-slate-400">{formatDateLabel(t.date)} · {formatTimeLabel(t.time)}</p>
              </div>
              <StatusBadge status={t.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
