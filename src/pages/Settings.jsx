import { useState } from 'react'
import { HiOutlineMoon, HiOutlineSun, HiOutlineDesktopComputer, HiOutlineTrash, HiOutlineRefresh } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'
import { useTodos } from '../context/TodoContext'

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const { loadTodos, todos, removeTodo } = useTodos()
  const [clearing, setClearing] = useState(false)

  const handleClearCompleted = async () => {
    const completed = todos.filter((t) => t.status === 'Completed')
    if (!completed.length) return
    if (!confirm(`${completed.length} ta bajarilgan vazifani o'chirmoqchimisiz?`)) return
    setClearing(true)
    try {
      for (const t of completed) await removeTodo(t.id)
    } finally {
      setClearing(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Sozlamalar</h2>
        <p className="text-sm text-slate-400">Ilova ko'rinishi va ma'lumotlarni boshqaring</p>
      </div>

      <div className="card p-6">
        <h3 className="mb-4 font-display text-base font-bold">Ko'rinish rejimi</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setTheme('light')}
            className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${theme === 'light' ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20' : 'border-slate-200 dark:border-white/10'}`}
          >
            <HiOutlineSun className="h-6 w-6 text-amber-500" />
            <span className="text-sm font-semibold">Yorug' rejim</span>
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${theme === 'dark' ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20' : 'border-slate-200 dark:border-white/10'}`}
          >
            <HiOutlineMoon className="h-6 w-6 text-indigo-500" />
            <span className="text-sm font-semibold">Tungi rejim</span>
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="mb-4 font-display text-base font-bold">Ma'lumotlar</h3>
        <div className="space-y-3">
          <button onClick={loadTodos} className="btn-secondary w-full justify-start">
            <HiOutlineRefresh className="h-5 w-5" />
            Vazifalarni qayta yuklash (API bilan sinxronlash)
          </button>
          <button onClick={handleClearCompleted} disabled={clearing} className="btn-secondary w-full justify-start text-rose-500 hover:border-rose-300">
            <HiOutlineTrash className="h-5 w-5" />
            {clearing ? "O'chirilmoqda..." : "Bajarilgan vazifalarni tozalash"}
          </button>
        </div>
      </div>

      <div className="card flex items-start gap-3 p-6">
        <HiOutlineDesktopComputer className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
        <div className="text-sm text-slate-500 dark:text-slate-300">
          <p className="font-semibold">Ma'lumotlar manbai</p>
          <p className="mt-1 text-slate-400">
            Barcha vazifalar MockAPI.io orqali saqlanadi, profil va tema esa brauzeringizning LocalStorage xotirasida saqlanadi.
          </p>
        </div>
      </div>
    </div>
  )
}
