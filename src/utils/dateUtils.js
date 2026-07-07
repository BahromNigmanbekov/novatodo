// Sana va vaqt bilan ishlash uchun yordamchi funksiyalar
// date maydoni: unix timestamp (soniyalarda), o'sha kunning 00:00 vaqti
// time maydoni: kun boshidan necha daqiqa o'tganini bildiruvchi son (0-1439)

export function dateToTimestamp(dateObj) {
  const d = new Date(dateObj)
  d.setHours(0, 0, 0, 0)
  return Math.floor(d.getTime() / 1000)
}

export function timestampToDateInputValue(ts) {
  if (!ts) return ''
  const d = new Date(ts * 1000)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export function timeMinutesToInputValue(mins) {
  if (mins === undefined || mins === null || isNaN(mins)) return ''
  const h = Math.floor(mins / 60) % 24
  const m = mins % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function inputValueToTimeMinutes(value) {
  if (!value) return 0
  const [h, m] = value.split(':').map(Number)
  return h * 60 + m
}

export function formatDateLabel(ts) {
  if (!ts) return "Sana yo'q"
  const d = new Date(ts * 1000)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  const target = new Date(d)
  target.setHours(0, 0, 0, 0)

  if (target.getTime() === today.getTime()) return 'Bugun'
  if (target.getTime() === tomorrow.getTime()) return 'Ertaga'

  return d.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', weekday: 'short' })
}

export function formatTimeLabel(mins) {
  if (mins === undefined || mins === null || isNaN(mins)) return ''
  const h = Math.floor(mins / 60) % 24
  const m = mins % 60
  const period = h < 12 ? 'AM' : 'PM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${period}`
}

export function isToday(ts) {
  if (!ts) return false
  const d = new Date(ts * 1000)
  const today = new Date()
  return (
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  )
}

export function isOverdue(ts, status) {
  if (!ts || status === 'Completed') return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return ts * 1000 < today.getTime()
}

export function getWeekdayLabels() {
  return ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya']
}
