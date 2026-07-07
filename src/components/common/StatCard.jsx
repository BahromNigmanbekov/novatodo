import { motion } from 'framer-motion'

export default function StatCard({ label, value, icon: Icon, tint = 'accent', suffix = '' }) {
  const tints = {
    accent: 'bg-accent-500/10 text-accent-600 dark:text-accent-300',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-300',
    rose: 'bg-rose-500/10 text-rose-600 dark:text-rose-300'
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="card flex items-center justify-between p-5"
    >
      <div>
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <p className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
          {value}
          <span className="text-base font-semibold text-slate-400">{suffix}</span>
        </p>
      </div>
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tints[tint]}`}>
        <Icon className="h-5 w-5" />
      </div>
    </motion.div>
  )
}
