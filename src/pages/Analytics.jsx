import { useMemo } from 'react'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  RadialBarChart, RadialBar
} from 'recharts'
import { useTodos } from '../context/TodoContext'
import { useTheme } from '../context/ThemeContext'

const STATUS_COLORS = { 'Not Started': '#94a3b8', 'In Progress': '#f59e0b', Completed: '#10b981' }
const CATEGORY_COLORS = ['#6f5bf5', '#14b8a6', '#f59e0b', '#f43f5e', '#0ea5e9', '#8b5cf6']

export default function Analytics() {
  const { todos, stats } = useTodos()
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.08)' : '#eef0f5'
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b'

  const statusData = [
    { name: 'Bajarilgan', value: stats.completed, key: 'Completed' },
    { name: 'Jarayonda', value: stats.inProgress, key: 'In Progress' },
    { name: 'Boshlanmagan', value: stats.notStarted, key: 'Not Started' }
  ]

  const categoryData = useMemo(() => {
    const map = {}
    todos.forEach((t) => { map[t.category] = (map[t.category] || 0) + 1 })
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  }, [todos])

  const weeklyData = useMemo(() => {
    const days = ['Yak', 'Du', 'Se', 'Chor', 'Pay', 'Ju', 'Sha']
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const buckets = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const ts = Math.floor(d.getTime() / 1000)
      const dayTodos = todos.filter((t) => {
        const td = new Date(t.date * 1000)
        td.setHours(0, 0, 0, 0)
        return Math.floor(td.getTime() / 1000) === ts
      })
      buckets.push({
        name: days[d.getDay()],
        Bajarilgan: dayTodos.filter((t) => t.status === 'Completed').length,
        Jami: dayTodos.length
      })
    }
    return buckets
  }, [todos])

  const radialData = [{ name: "Bajarilish", value: stats.completionRate, fill: '#6f5bf5' }]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Analitika</h2>
        <p className="text-sm text-slate-400">Produktivligingiz haqida umumiy ko'rinish</p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-1">
          <h3 className="mb-3 font-display text-base font-bold">Bajarilish darajasi</h3>
          <div className="relative flex h-56 items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={radialData} startAngle={90} endAngle={-270}>
                <RadialBar background dataKey="value" cornerRadius={12} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="font-display text-3xl font-bold">{stats.completionRate}%</span>
              <span className="text-xs text-slate-400">{stats.completed}/{stats.total} bajarildi</span>
            </div>
          </div>
        </div>

        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-3 font-display text-base font-bold">Holat bo'yicha taqsimot</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={4}>
                  {statusData.map((entry) => (
                    <Cell key={entry.key} fill={STATUS_COLORS[entry.key]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-3 font-display text-base font-bold">Haftalik progress</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Jami" fill="#c7c1fb" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Bajarilgan" fill="#6f5bf5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-3 font-display text-base font-bold">Kategoriyalar</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={80} paddingAngle={3}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
