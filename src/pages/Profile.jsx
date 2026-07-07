import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineCamera, HiOutlineMail, HiOutlineLocationMarker, HiOutlineCheck } from 'react-icons/hi'
import { useProfile } from '../context/ProfileContext'
import { useTodos } from '../context/TodoContext'

export default function Profile() {
  const { profile, updateProfile } = useProfile()
  const { stats } = useTodos()
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      alert('Rasm hajmi 2MB dan oshmasligi kerak')
      return
    }
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, avatar: reader.result }))
    reader.readAsDataURL(file)
  }

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Profil</h2>
        <p className="text-sm text-slate-400">Shaxsiy ma'lumotlaringizni tahrirlang</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
        <div className="mb-6 flex flex-col items-center gap-4 sm:flex-row">
          <div className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-card dark:border-white/10">
            {form.avatar ? (
              <img src={form.avatar} alt="Profil rasmi" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-accent-100 font-display text-3xl font-bold text-accent-600 dark:bg-accent-900/40">
                {form.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            <label className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/40 text-white opacity-0 transition group-hover:opacity-100">
              <HiOutlineCamera className="h-6 w-6" />
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </label>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="font-display text-xl font-bold">{form.name}</h3>
            <p className="flex items-center justify-center gap-1 text-sm text-slate-400 sm:justify-start">
              <HiOutlineMail className="h-4 w-4" /> {form.email}
            </p>
            <p className="flex items-center justify-center gap-1 text-sm text-slate-400 sm:justify-start">
              <HiOutlineLocationMarker className="h-4 w-4" /> {form.location}
            </p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-3 gap-3 rounded-xl bg-accent-50/60 p-4 text-center dark:bg-white/5">
          <div>
            <p className="font-display text-xl font-bold">{stats.total}</p>
            <p className="text-xs text-slate-400">Jami vazifa</p>
          </div>
          <div>
            <p className="font-display text-xl font-bold text-emerald-500">{stats.completed}</p>
            <p className="text-xs text-slate-400">Bajarilgan</p>
          </div>
          <div>
            <p className="font-display text-xl font-bold text-accent-500">{stats.completionRate}%</p>
            <p className="text-xs text-slate-400">Samaradorlik</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-500">To'liq ism</label>
              <input className="input-field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-500">Email</label>
              <input className="input-field" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-500">Manzil</label>
            <input className="input-field" value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-500">Bio</label>
            <textarea className="input-field min-h-[90px] resize-none" value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} />
          </div>
          <button type="submit" className="btn-primary">
            {saved ? <HiOutlineCheck className="h-4 w-4" /> : null}
            {saved ? 'Saqlandi' : "O'zgarishlarni saqlash"}
          </button>
        </form>
      </motion.div>
    </div>
  )
}
