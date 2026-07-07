import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineViewGrid, HiOutlineClipboardCheck, HiOutlineChartBar, HiOutlineCog, HiOutlineUserCircle } from 'react-icons/hi'
import { useProfile } from '../../context/ProfileContext'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: HiOutlineViewGrid, end: true },
  { to: '/tasks', label: 'Vazifalar', icon: HiOutlineClipboardCheck },
  { to: '/analytics', label: 'Analitika', icon: HiOutlineChartBar },
  { to: '/profile', label: 'Profil', icon: HiOutlineUserCircle },
  { to: '/settings', label: 'Sozlamalar', icon: HiOutlineCog }
]

export default function Sidebar({ mobileOpen, onClose }) {
  const { profile } = useProfile()

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : undefined }}
        className={`fixed z-40 flex h-full w-64 flex-col border-r border-slate-200/70 bg-white/80 backdrop-blur-xl px-4 py-6 transition-transform duration-300 dark:border-white/10 dark:bg-surface-dark/90 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:flex`}
      >
        <div className="mb-8 flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500 shadow-glow">
            <span className="font-display text-lg font-bold text-white">N</span>
          </div>
          <span className="font-display text-xl font-bold tracking-tight">Nova</span>
        </div>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-accent-500 text-white shadow-glow'
                    : 'text-slate-500 hover:bg-accent-50 hover:text-accent-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-accent-300'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200/70 p-3 dark:border-white/10">
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-accent-100 dark:bg-accent-900/40">
            {profile.avatar ? (
              <img src={profile.avatar} alt="avatar" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm font-bold text-accent-600">
                {profile.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{profile.name}</p>
            <p className="truncate text-xs text-slate-400">{profile.email}</p>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
