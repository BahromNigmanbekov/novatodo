// Oddiy o'zbekcha matnni vazifaga aylantiruvchi "AI" parser (tashqi API ishlatilmaydi)
// Masalan: "ertaga soat 9 da React o'rganish" -> { title: "React o'rganish", date, time }

import { dateToTimestamp } from './dateUtils'

const NUMBER_WORDS = {
  bir: 1, ikki: 2, uch: 3, tort: 4, "to'rt": 4, besh: 5, olti: 6,
  yetti: 7, sakkiz: 8, toqqiz: 9, "to'qqiz": 9, on: 10, "o'n": 10,
  yigirma: 20, ottiz: 30, qirq: 40, ellik: 50
}

function wordsToNumber(str) {
  const cleaned = str.toLowerCase().trim()
  if (/^\d+$/.test(cleaned)) return parseInt(cleaned, 10)
  return NUMBER_WORDS[cleaned] ?? null
}

function resolveDate(text) {
  const lower = text.toLowerCase()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (lower.includes('ertaga')) {
    const d = new Date(today)
    d.setDate(d.getDate() + 1)
    return { date: dateToTimestamp(d), matched: 'ertaga' }
  }
  if (lower.includes('indinga') || lower.includes("bugundan keyin")) {
    const d = new Date(today)
    d.setDate(d.getDate() + 2)
    return { date: dateToTimestamp(d), matched: 'indinga' }
  }
  if (lower.includes('bugun')) {
    return { date: dateToTimestamp(today), matched: 'bugun' }
  }

  const weekdays = {
    dushanba: 1, seshanba: 2, chorshanba: 3, payshanba: 4,
    juma: 5, shanba: 6, yakshanba: 0
  }
  for (const [name, idx] of Object.entries(weekdays)) {
    if (lower.includes(name)) {
      const d = new Date(today)
      let diff = (idx - d.getDay() + 7) % 7
      if (diff === 0) diff = 7
      d.setDate(d.getDate() + diff)
      return { date: dateToTimestamp(d), matched: name }
    }
  }

  return { date: dateToTimestamp(today), matched: null }
}

function resolveTime(text) {
  const lower = text.toLowerCase()

  // "soat 9 da", "soat 09:30 da", "9:30 da"
  let match = lower.match(/soat\s+(\d{1,2})[:.](\d{2})/)
  if (match) return { minutes: parseInt(match[1]) * 60 + parseInt(match[2]), raw: match[0] }

  match = lower.match(/(\d{1,2})[:.](\d{2})/)
  if (match) return { minutes: parseInt(match[1]) * 60 + parseInt(match[2]), raw: match[0] }

  match = lower.match(/soat\s+(\d{1,2})\s*(kechqurun|tushdan keyin|kunduzi|ertalab)?/)
  if (match) {
    let h = parseInt(match[1])
    const period = match[2]
    if (period === 'kechqurun' && h < 12) h += 12
    if (period === 'tushdan keyin' && h < 12) h += 12
    return { minutes: h * 60, raw: match[0] }
  }

  match = lower.match(/soat\s+([a-zA-Z'ʻ]+)/)
  if (match) {
    const num = wordsToNumber(match[1])
    if (num !== null) return { minutes: num * 60, raw: match[0] }
  }

  return { minutes: 9 * 60, raw: null }
}

function extractTitle(text, dateMatch, timeMatch) {
  let clean = text

  const removals = [
    /ertaga/gi, /indinga/gi, /bugundan keyin/gi, /bugun/gi,
    /dushanba/gi, /seshanba/gi, /chorshanba/gi, /payshanba/gi,
    /juma/gi, /shanba/gi, /yakshanba/gi
  ]
  removals.forEach((r) => { clean = clean.replace(r, '') })

  if (timeMatch?.raw) {
    clean = clean.replace(new RegExp(timeMatch.raw, 'i'), '')
  }
  clean = clean.replace(/soat/gi, '')
  clean = clean.replace(/\s{2,}/g, ' ').replace(/^[\s,.-]+|[\s,.-]+$/g, '')

  if (!clean) clean = text.trim()
  return clean.charAt(0).toUpperCase() + clean.slice(1)
}

export function parseTaskFromText(text) {
  if (!text || !text.trim()) return null

  const dateInfo = resolveDate(text)
  const timeInfo = resolveTime(text)
  const title = extractTitle(text, dateInfo, timeInfo)

  let priority = 'Medium'
  const lower = text.toLowerCase()
  if (lower.includes('muhim') || lower.includes('shoshilinch') || lower.includes('zarur')) priority = 'High'
  if (lower.includes('oddiy') || lower.includes('shoshmasdan')) priority = 'Low'

  let category = 'Umumiy'
  if (/react|kod|dastur|frontend|backend|dasturlash/i.test(text)) category = "Dasturlash"
  else if (/ielts|ingliz|til|grammatika|reading|listening/i.test(text)) category = 'Ta\'lim'
  else if (/sport|yugur|trenirovka|zal/i.test(text)) category = 'Sport'
  else if (/uchrashuv|meeting|ish|klient/i.test(text)) category = 'Ish'

  return {
    title: title || 'Yangi vazifa',
    date: dateInfo.date,
    time: timeInfo.minutes,
    priority,
    category,
    status: 'Not Started',
    description: `AI orqali avtomatik yaratildi: "${text.trim()}"`
  }
}
