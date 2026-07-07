import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSparkles, HiOutlineX, HiOutlinePaperAirplane } from 'react-icons/hi'
import VoiceInputButton from './VoiceInputButton'
import { useTodos } from '../../context/TodoContext'
import { parseTaskFromText } from '../../utils/nlpParser'
import { formatDateLabel, formatTimeLabel } from '../../utils/dateUtils'

const TASHKENT = { lat: 41.2995, lon: 69.2401 }

const QUICK_QUESTIONS = [
  'Bugunni qanday rejalashtiray?',
  "Diqqatimni qanday jamlayman?",
  'Menga motivatsiya ber',
  "React'ni qanday o'rganaman?",
  'IELTS ga qanday tayyorlanaman?',
  "Prokrastinatsiyani qanday to'xtataman?"
]

const KB = [
  {
    match: ['rejalashtir', 'bugun', 'kun tartib'],
    reply: "Kunni rejalashtirish uchun eng muhim 3 ta vazifani belgilang va ularni ertalab bajaring. Katta ishni kichik qadamlarga bo'ling, har bir vazifaga aniq vaqt belgilang va Pomodoro texnikasidan (25 daqiqa ish, 5 daqiqa tanaffus) foydalaning. Xohlasangiz, sizga hozir bitta vazifa qo'shib qo'yay — shunchaki 'ertaga soat 9 da ... qo'sh' deb yozing."
  },
  {
    match: ['diqqat', 'fokus', 'jamla'],
    reply: "Fokusni oshirish uchun: 1) Telefon bildirishnomalarini o'chiring, 2) Bitta vaqtda faqat bitta vazifa bilan shug'ullaning, 3) Pomodoro texnikasi (25/5 daqiqa) dan foydalaning, 4) Ish joyingizni tartibli tuting. Kichik va aniq maqsadlar diqqatni ushlab turishga yordam beradi."
  },
  {
    match: ['motivatsiya', 'kuch', 'charchadim', 'holsizman'],
    reply: "Har bir katta yutuq kichik, izchil qadamlardan boshlanadi. Bugungi kichik harakatingiz ertangi katta natijaning poydevoridir. Charchagan bo'lsangiz ham, faqat 5 daqiqa davom eting — ko'pincha shu 5 daqiqa sizni yana ishga kirishtiradi. Siz buni uddalaysiz! 💪"
  },
  {
    match: ['react', 'frontend', 'dasturlash', 'dastur'],
    reply: "React'ni o'rganish uchun: 1) Avval JavaScript asoslarini (ES6+, funksiyalar, massivlar) mustahkamlang, 2) Komponentlar va props/state tushunchalarini o'rganing, 3) Hooks (useState, useEffect) bilan amaliyot qiling, 4) Kichik loyihalar (todo-list, kalkulyator) yarating. Amaliyot — eng yaxshi o'qituvchi."
  },
  {
    match: ['ielts', 'ingliz', 'til o\u2019rga', 'til orga'],
    reply: "IELTS'ga tayyorgarlik uchun: 1) Har kuni kamida 30 daqiqa Listening va Reading mashq qiling, 2) Writing uchun namunaviy insholarni tahlil qiling va o'zingiz yozib ko'ring, 3) Speaking uchun oyna oldida yoki hamsuhbat bilan gaplashing, 4) Haftada bitta to'liq mock test topshiring. Muntazamlik natijani belgilaydi."
  },
  {
    match: ['prokrastinatsiya', 'kechiktir', 'dangasalik', 'erinchoqlik'],
    reply: "Prokrastinatsiyani yengish uchun: 1) Vazifani kichik qismlarga bo'ling, 2) '2 daqiqa qoidasi'dan foydalaning — agar ish 2 daqiqada bajarilsa, uni darhol qiling, 3) Aniq muddat qo'ying, 4) Chalg'ituvchi omillarni (telefon, ijtimoiy tarmoq) vaqtincha o'chiring. Boshlash — eng qiyin qismi, lekin eng muhimi ham shu."
  },
  {
    match: ['ob-havo', 'ob havo', 'harorat', 'yomg\u2019ir', 'yomgir'],
    reply: null // Maxsus ishlov beriladi (haqiqiy ob-havo API orqali)
  },
  {
    match: ['salom', 'assalom', 'hi', 'hello'],
    reply: "Assalomu alaykum! Men Nova — sizning shaxsiy AI yordamchingizman. Sizga kun tartibini rejalashtirish, fokuslanish, motivatsiya olish yoki yangi vazifa qo'shishda yordam bera olaman. Nima bilan yordam beray?"
  },
  {
    match: ['rahmat', 'tashakkur'],
    reply: "Arzimaydi! Yana biror narsa kerak bo'lsa, doim shu yerdaman. 🙌"
  }
]

function findAnswer(text) {
  const lower = text.toLowerCase()
  return KB.find((item) => item.match.some((m) => lower.includes(m)))
}

function looksLikeTaskCommand(text) {
  const lower = text.toLowerCase()
  return ['qo\u2019sh', 'qosh', 'yarat', 'eslat', 'vazifa', 'reja tuz', 'todo'].some((k) => lower.includes(k))
}

async function getWeatherReply() {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${TASHKENT.lat}&longitude=${TASHKENT.lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
    )
    const data = await res.json()
    const t = Math.round(data.current.temperature_2m)
    const max = Math.round(data.daily.temperature_2m_max[0])
    const min = Math.round(data.daily.temperature_2m_min[0])
    return `Hozir havo harorati taxminan ${t}°C. Bugun kutilayotgan harorat ${min}° dan ${max}° gacha. Tashqariga chiqsangiz, mos kiyim tanlashni unutmang!`
  } catch {
    return "Ob-havo ma'lumotini hozircha ololmadim — internet aloqasini tekshirib ko'ring."
  }
}

export default function FloatingAIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Salom! Men Nova — AI yordamchingizman. Menga savol bering yoki 'ertaga soat 9 da React o'rganish' kabi gap yozib, vazifa qo'shishimni so'rang." }
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef(null)
  const { addTodo } = useTodos()

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  const pushMessage = (role, text) => setMessages((m) => [...m, { role, text }])

  const handleSend = async (rawText) => {
    const text = (rawText ?? input).trim()
    if (!text) return
    pushMessage('user', text)
    setInput('')
    setThinking(true)

    await new Promise((r) => setTimeout(r, 450))

    const lower = text.toLowerCase()
    const isWeather = ['ob-havo', 'ob havo', 'harorat'].some((k) => lower.includes(k))

    if (isWeather) {
      const reply = await getWeatherReply()
      pushMessage('ai', reply)
      setThinking(false)
      return
    }

    if (looksLikeTaskCommand(text)) {
      try {
        const parsed = parseTaskFromText(text)
        await addTodo(parsed)
        pushMessage(
          'ai',
          `Vazifa qo'shildi ✅\n"${parsed.title}" — ${formatDateLabel(parsed.date)}, ${formatTimeLabel(parsed.time)}. Uni "Vazifalar" sahifasida ko'rishingiz mumkin.`
        )
      } catch {
        pushMessage('ai', "Vazifani qo'sha olmadim, internetni tekshirib qaytadan urinib ko'ring.")
      }
      setThinking(false)
      return
    }

    const found = findAnswer(text)
    if (found?.reply) {
      pushMessage('ai', found.reply)
    } else {
      pushMessage(
        'ai',
        "Bu haqida aniq javobim yo'q, lekin quyidagilarda yordam bera olaman: kun tartibini rejalashtirish, fokuslanish, motivatsiya, React yoki IELTS bo'yicha maslahat, ob-havo va vazifa qo'shish. Masalan: 'ertaga soat 15:00 da IELTS mashq qilish' deb yozing."
      )
    }
    setThinking(false)
  }

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white shadow-glow sm:bottom-8 sm:right-8"
        aria-label="AI yordamchi"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <HiOutlineX className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <HiSparkles className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="fixed bottom-24 right-4 z-50 flex h-[70vh] w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-surface-darksoft sm:bottom-28 sm:right-8"
          >
            <div className="flex items-center gap-2.5 border-b border-slate-100 bg-gradient-to-r from-accent-500 to-accent-600 px-4 py-4 text-white dark:border-white/10">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                <HiSparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold">Nova AI</p>
                <p className="text-xs text-white/80">Shaxsiy produktivlik yordamchingiz</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm ${
                      m.role === 'user'
                        ? 'rounded-br-md bg-accent-500 text-white'
                        : 'rounded-bl-md bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md bg-slate-100 px-3.5 py-2.5 dark:bg-white/10">
                    <span className="inline-block animate-pulseSoft text-sm text-slate-400">Yozmoqda...</span>
                  </div>
                </div>
              )}

              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="rounded-full border border-accent-200 bg-accent-50 px-3 py-1.5 text-xs font-medium text-accent-600 transition hover:bg-accent-100 dark:border-accent-800 dark:bg-accent-900/30 dark:text-accent-300"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); handleSend() }}
              className="flex items-center gap-2 border-t border-slate-100 p-3 dark:border-white/10"
            >
              <VoiceInputButton onResult={(t) => handleSend(t)} />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Savol yozing yoki vazifa qo'shing..."
                className="input-field flex-1"
              />
              <button type="submit" className="btn-primary !px-3.5" aria-label="Yuborish">
                <HiOutlinePaperAirplane className="h-4 w-4 rotate-90" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
