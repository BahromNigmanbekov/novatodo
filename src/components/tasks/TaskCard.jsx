import { motion } from 'framer-motion'
import { HiOutlinePencil, HiOutlineTrash, HiOutlineCheckCircle, HiOutlineClock } from 'react-icons/hi'
import { StatusBadge, PriorityBadge } from '../common/Badges'
import { formatDateLabel, formatTimeLabel } from '../../utils/dateUtils'

export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -3 }}
      className="card group flex flex-col overflow-hidden"
    >
      {task.image && (
        <div className="h-32 w-full overflow-hidden">
          <img src={task.image} alt={task.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className={`font-display text-sm font-semibold leading-snug ${task.status === 'Completed' ? 'text-slate-400 line-through' : ''}`}>
            {task.title}
          </h3>
          <button
            onClick={() => onToggle(task.id)}
            className={`shrink-0 rounded-full transition ${task.status === 'Completed' ? 'text-emerald-500' : 'text-slate-300 hover:text-emerald-500'}`}
            aria-label="Bajarildi deb belgilash"
          >
            <HiOutlineCheckCircle className="h-6 w-6" />
          </button>
        </div>

        {task.description && (
          <p className="mb-3 line-clamp-2 text-xs text-slate-400">{task.description}</p>
        )}

        <div className="mb-3 flex flex-wrap gap-1.5">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
          <span className="chip bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300">{task.category}</span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/10">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <HiOutlineClock className="h-3.5 w-3.5" />
            {formatDateLabel(task.date)} · {formatTimeLabel(task.time)}
          </div>
          <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
            <button onClick={() => onEdit(task)} className="rounded-lg p-1.5 text-slate-400 hover:bg-accent-50 hover:text-accent-600 dark:hover:bg-white/10">
              <HiOutlinePencil className="h-4 w-4" />
            </button>
            <button onClick={() => onDelete(task.id)} className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-white/10">
              <HiOutlineTrash className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
