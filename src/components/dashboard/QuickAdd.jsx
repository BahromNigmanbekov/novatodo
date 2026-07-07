import { useState } from 'react'
import { HiOutlinePlus } from 'react-icons/hi'
import VoiceInputButton from '../ai/VoiceInputButton'
import { parseTaskFromText } from '../../utils/nlpParser'
import { useTodos } from '../../context/TodoContext'

export default function QuickAdd({ onOpenFull }) {
  const [text, setText] = useState('')
  const [adding, setAdding] = useState(false)
  const { addTodo } = useTodos()

  const handleQuickAdd = async (raw) => {
    const value = (raw ?? text).trim()
    if (!value) return
    setAdding(true)
    try {
      const parsed = parseTaskFromText(value)
      await addTodo(parsed)
      setText('')
    } finally {
      setAdding(false)
    }
  }

  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-base font-bold">Tezkor qo'shish</h3>
        <button onClick={onOpenFull} className="text-xs font-semibold text-accent-500 hover:underline">
          Batafsil shakl
        </button>
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); handleQuickAdd() }}
        className="flex items-center gap-2"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Masalan: ertaga soat 9 da React o'rganish"
          className="input-field flex-1"
        />
        <VoiceInputButton onResult={(t) => handleQuickAdd(t)} />
        <button type="submit" disabled={adding} className="btn-primary !px-3.5">
          <HiOutlinePlus className="h-4 w-4" />
        </button>
      </form>
      <p className="mt-2 text-xs text-slate-400">
        Yozing yoki gapiring — AI sana, vaqt va kategoriyani avtomatik aniqlaydi.
      </p>
    </div>
  )
}
