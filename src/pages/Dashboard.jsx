import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineClipboardCheck, HiOutlineClock, HiOutlineCheckCircle, HiOutlineChartPie } from 'react-icons/hi'
import { useTodos } from '../context/TodoContext'
import { useProfile } from '../context/ProfileContext'
import StatCard from '../components/common/StatCard'
import QuickAdd from '../components/dashboard/QuickAdd'
import RecentActivity from '../components/dashboard/RecentActivity'
import WeatherWidget from '../components/dashboard/WeatherWidget'
import TaskCard from '../components/tasks/TaskCard'
import TaskModal from '../components/tasks/TaskModal'
import { isToday } from '../utils/dateUtils'

export default function Dashboard() {
  const { todos, stats, loading, error, editTodo, removeTodo, toggleComplete, addTodo } = useTodos()
  const { profile } = useProfile()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const todaysTasks = useMemo(() => todos.filter((t) => isToday(t.date)), [todos])

  const openEdit = (task) => { setEditingTask(task); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditingTask(null) }

  const handleSubmit = async (payload) => {
    if (editingTask) await editTodo(editingTask.id, payload)
    else await addTodo(payload)
  }

  const firstName = profile.name?.split(' ')[0] || 'Do\u2019st'

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Xush kelibsiz, {firstName} 👋
        </h2>
        <p className="mt-1 text-sm text-slate-400">Bugungi kunni samarali o'tkazish uchun rejangizni ko'rib chiqing.</p>
      </motion.div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-900 dark:bg-rose-950/40">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Jami vazifalar" value={stats.total} icon={HiOutlineClipboardCheck} tint="accent" />
        <StatCard label="Bajarilgan" value={stats.completed} icon={HiOutlineCheckCircle} tint="green" />
        <StatCard label="Jarayonda" value={stats.inProgress} icon={HiOutlineClock} tint="amber" />
        <StatCard label="Bajarilish %" value={stats.completionRate} suffix="%" icon={HiOutlineChartPie} tint="rose" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <QuickAdd onOpenFull={() => setModalOpen(true)} />

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Bugungi vazifalar</h3>
              <span className="text-xs font-medium text-slate-400">{todaysTasks.length} ta vazifa</span>
            </div>

            {loading ? (
              <div className="card flex items-center justify-center py-16 text-sm text-slate-400">Yuklanmoqda...</div>
            ) : todaysTasks.length === 0 ? (
              <div className="card flex flex-col items-center gap-2 py-12 text-center text-slate-400">
                <p className="text-sm">Bugun uchun vazifa yo'q. Yangi reja qo'shing!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {todaysTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={openEdit}
                    onDelete={removeTodo}
                    onToggle={toggleComplete}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <WeatherWidget />
          <RecentActivity tasks={todos} />
        </div>
      </div>

      <TaskModal open={modalOpen} onClose={closeModal} onSubmit={handleSubmit} initialTask={editingTask} />
    </div>
  )
}
