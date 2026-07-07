import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineX, HiOutlinePhotograph, HiOutlineTrash } from 'react-icons/hi'
import { dateToTimestamp, timestampToDateInputValue, timeMinutesToInputValue, inputValueToTimeMinutes } from '../../utils/dateUtils'

const PRIORITIES = ['Low', 'Medium', 'High']
const CATEGORIES = ['Umumiy', 'Dasturlash', "Ta'lim", 'Sport', 'Ish', 'Shaxsiy']
const STATUSES = ['Not Started', 'In Progress', 'Completed']

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: 'Medium',
  category: 'Umumiy',
  status: 'Not Started',
  date: timestampToDateInputValue(dateToTimestamp(new Date())),
  time: '09:00',
  image: ''
}

export default function TaskModal({ open, onClose, onSubmit, initialTask }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || '',
        description: initialTask.description || '',
        priority: initialTask.priority || 'Medium',
        category: initialTask.category || 'Umumiy',
        status: initialTask.status || 'Not Started',
        date: timestampToDateInputValue(initialTask.date) || EMPTY_FORM.date,
        time: timeMinutesToInputValue(initialTask.time) || '09:00',
        image: initialTask.image || ''
      })
    } else {
      setForm(EMPTY_FORM)
    }
  }, [initialTask, open])

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      alert("Rasm hajmi 2MB dan oshmasligi kerak")
      return
    }
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result }))
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    setSaving(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        category: form.category,
        status: form.status,
        date: dateToTimestamp(form.date),
        time: inputValueToTimeMinutes(form.time),
        image: form.image
      })
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-surface-darksoft sm:rounded-3xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">
                {initialTask ? 'Vazifani tahrirlash' : 'Yangi vazifa'}
              </h2>
              <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10">
                <HiOutlineX className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-500">Sarlavha</label>
                <input
                  className="input-field"
                  placeholder="Masalan: React loyihasini yakunlash"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                  autoFocus
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-500">Tavsif</label>
                <textarea
                  className="input-field min-h-[80px] resize-none"
                  placeholder="Qisqacha izoh..."
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-500">Sana</label>
                  <input
                    type="date"
                    className="input-field"
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-500">Vaqt</label>
                  <input
                    type="time"
                    className="input-field"
                    value={form.time}
                    onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-500">Muhimlik</label>
                  <select
                    className="input-field"
                    value={form.priority}
                    onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))}
                  >
                    {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-500">Kategoriya</label>
                  <select
                    className="input-field"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  >
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-500">Holat</label>
                <select
                  className="input-field"
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-500">Rasm (ixtiyoriy)</label>
                {form.image ? (
                  <div className="relative w-full overflow-hidden rounded-xl">
                    <img src={form.image} alt="vazifa rasmi" className="h-40 w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, image: '' }))}
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-black/50 text-white hover:bg-black/70"
                    >
                      <HiOutlineTrash className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 py-6 text-slate-400 transition hover:border-accent-300 hover:text-accent-500 dark:border-white/10">
                    <HiOutlinePhotograph className="h-6 w-6" />
                    <span className="text-xs font-medium">Rasm yuklash uchun bosing</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                )}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button type="button" onClick={onClose} className="btn-secondary flex-1">Bekor qilish</button>
              <button type="submit" disabled={saving} className="btn-primary flex-1">
                {saving ? 'Saqlanmoqda...' : initialTask ? 'Saqlash' : "Qo'shish"}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
