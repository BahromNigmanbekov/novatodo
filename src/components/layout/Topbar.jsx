import { HiOutlineMenu, HiOutlineMoon, HiOutlineSun } from 'react-icons/hi'
import { useTheme } from '../../context/ThemeContext'
import { useLocation } from 'react-router-dom'

const TITLES = {
  '/': 'Dashboard',
  '/tasks': 'Vazifalar',
  '/analytics': 'Analitika',
  '/profile': 'Profil',
  '/settings': 'Sozlamalar'
}

export default function Topbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const title = TITLES[location.pathname] || 'Nova'

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/70 bg-white/70 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-surface-dark/80 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 lg:hidden"
          aria-label="Menyuni ochish"
        >
          <HiOutlineMenu className="h-5 w-5" />
        </button>
        <h1 className="font-display text-lg font-bold sm:text-xl">{title}</h1>
      </div>

      <button
        onClick={toggleTheme}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:border-accent-300 hover:text-accent-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
        aria-label="Rejimni almashtirish"
      >
        {theme === 'dark' ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
      </button>
    </header>
  )
}
