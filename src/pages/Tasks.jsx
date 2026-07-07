import { useMemo, useState } from 'react'
import { HiOutlinePlus } from 'react-icons/hi'
import { useTodos } from '../context/TodoContext'
import SearchFilterBar from '../components/tasks/SearchFilterBar'
import TaskTable from '../components/tasks/TaskTable'
import TaskCard from '../components/tasks/TaskCard'
import TaskModal from '../components/tasks/TaskModal'
import { AnimatePresence, motion } from 'framer-motion'

export default function Tasks() {
  const { todos, loading, error, addTodo, editTodo, removeTodo, toggleComplete } = useTodos()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [view, setView] = useState('table')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const filtered = useMemo(() => {
    return todos.filter((t) => {
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase())
      const matchesFilter = filter === 'all' || t.status === filter
      return matchesSearch && matchesFilter
    })
  }, [todos, search, filter])

  const openCreate = () => { setEditingTask(null); setModalOpen(true) }
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditingTask(null) }

  const handleSubmit = async (payload) => {
    if (editingTask) await editTodo(editingTask.id, payload)
    else await addTodo(payload)
  }

  const handleDelete = async (id) => {
    if (confirm("Vazifani o'chirmoqchimisiz?")) await removeTodo(id)
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Vazifalar</h2>
          <p className="text-sm text-slate-400">Barcha rejalaringizni shu yerda boshqaring</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <HiOutlinePlus className="h-4 w-4" />
          <span className="hidden sm:inline">Yangi vazifa</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-900 dark:bg-rose-950/40">
          {error}
        </div>
      )}

      <SearchFilterBar search={search} onSearch={setSearch} filter={filter} onFilter={setFilter} view={view} onView={setView} />

      {loading ? (
        <div className="card flex items-center justify-center py-20 text-sm text-slate-400">Yuklanmoqda...</div>
      ) : view === 'table' ? (
        <TaskTable tasks={filtered} onEdit={openEdit} onDelete={handleDelete} onToggle={toggleComplete} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filtered.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={openEdit} onDelete={handleDelete} onToggle={toggleComplete} />
            ))}
          </AnimatePresence>
          {filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card col-span-full flex flex-col items-center gap-2 py-16 text-center text-slate-400">
              <p className="text-sm">Hech qanday vazifa topilmadi</p>
            </motion.div>
          )}
        </div>
      )}

      <TaskModal open={modalOpen} onClose={closeModal} onSubmit={handleSubmit} initialTask={editingTask} />
    </div>
  )
}
