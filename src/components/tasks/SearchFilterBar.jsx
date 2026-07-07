import { HiOutlineSearch } from 'react-icons/hi'

const FILTERS = [
  { key: 'all', label: 'Barchasi' },
  { key: 'Completed', label: 'Bajarilgan' },
  { key: 'In Progress', label: 'Jarayonda' },
  { key: 'Not Started', label: 'Boshlanmagan' }
]

export default function SearchFilterBar({ search, onSearch, filter, onFilter, view, onView }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <HiOutlineSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Vazifa qidirish..."
          className="input-field pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => onFilter(f.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === f.key
                  ? 'bg-accent-500 text-white shadow-glow'
                  : 'bg-white text-slate-500 hover:text-accent-600 dark:bg-white/5 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="ml-1 flex gap-1 rounded-lg border border-slate-200 p-1 dark:border-white/10">
          <button
            onClick={() => onView('grid')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${view === 'grid' ? 'bg-accent-500 text-white' : 'text-slate-400'}`}
          >
            Kartochka
          </button>
          <button
            onClick={() => onView('table')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${view === 'table' ? 'bg-accent-500 text-white' : 'text-slate-400'}`}
          >
            Jadval
          </button>
        </div>
      </div>
    </div>
  )
}
