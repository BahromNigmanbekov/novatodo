import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlinePencil, HiOutlineTrash, HiOutlineCheck, HiOutlinePhotograph } from 'react-icons/hi'
import { StatusBadge, PriorityBadge } from '../common/Badges'
import { formatDateLabel, formatTimeLabel } from '../../utils/dateUtils'

export default function TaskTable({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks.length) {
    return (
      <div className="card flex flex-col items-center justify-center gap-2 py-16 text-center">
        <p className="font-display text-lg font-semibold">Hech qanday vazifa topilmadi</p>
        <p className="text-sm text-slate-400">Yangi vazifa qo'shing yoki filtrlarni o'zgartiring</p>
      </div>
    )
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400 dark:border-white/10">
            <th className="px-4 py-3 font-semibold">Holat</th>
            <th className="px-4 py-3 font-semibold">Vazifa</th>
            <th className="px-4 py-3 font-semibold">Muhimlik</th>
            <th className="px-4 py-3 font-semibold">Kategoriya</th>
            <th className="px-4 py-3 font-semibold">Sana</th>
            <th className="px-4 py-3 font-semibold">Vaqt</th>
            <th className="px-4 py-3 text-right font-semibold">Amallar</th>
          </tr>
        </thead>
        <tbody>
          <AnimatePresence initial={false}>
            {tasks.map((task) => (
              <motion.tr
                key={task.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border-b border-slate-50 transition hover:bg-accent-50/40 dark:border-white/5 dark:hover:bg-white/5"
              >
                <td className="px-4 py-3">
                  <button onClick={() => onToggle(task.id)}>
                    <StatusBadge status={task.status} />
                  </button>
                </td>
                <td className="max-w-[240px] px-4 py-3">
                  <div className="flex items-center gap-2">
                    {task.image ? (
                      <img src={task.image} alt="" className="h-8 w-8 shrink-0 rounded-lg object-cover" />
                    ) : (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-300 dark:bg-white/10">
                        <HiOutlinePhotograph className="h-4 w-4" />
                      </div>
                    )}
                    <span className={`truncate font-medium ${task.status === 'Completed' ? 'text-slate-400 line-through' : ''}`}>
                      {task.title}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3"><PriorityBadge priority={task.priority} /></td>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-300">{task.category}</td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500 dark:text-slate-300">{formatDateLabel(task.date)}</td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500 dark:text-slate-300">{formatTimeLabel(task.time)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => onToggle(task.id)} className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-white/10" aria-label="Bajarildi">
                      <HiOutlineCheck className="h-4 w-4" />
                    </button>
                    <button onClick={() => onEdit(task)} className="rounded-lg p-1.5 text-slate-400 hover:bg-accent-50 hover:text-accent-600 dark:hover:bg-white/10" aria-label="Tahrirlash">
                      <HiOutlinePencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => onDelete(task.id)} className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-white/10" aria-label="O'chirish">
                      <HiOutlineTrash className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  )
}
