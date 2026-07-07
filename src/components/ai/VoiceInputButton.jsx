import { useEffect, useRef, useState } from 'react'
import { HiOutlineMicrophone } from 'react-icons/hi'
import { motion } from 'framer-motion'

// Brauzerning Web Speech API (SpeechRecognition) orqali ovozni matnga aylantiradi
export default function VoiceInputButton({ onResult, lang = 'uz-UZ' }) {
  const [listening, setListening] = useState(false)
  const [supported, setSupported] = useState(true)
  const recognitionRef = useRef(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setSupported(false)
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = lang
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      onResult(transcript)
    }
    recognition.onend = () => setListening(false)
    recognition.onerror = () => setListening(false)

    recognitionRef.current = recognition
    return () => recognition.abort()
  }, [lang, onResult])

  const toggleListening = () => {
    if (!recognitionRef.current) return
    if (listening) {
      recognitionRef.current.stop()
      setListening(false)
    } else {
      try {
        recognitionRef.current.start()
        setListening(true)
      } catch {
        setListening(false)
      }
    }
  }

  if (!supported) return null

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={toggleListening}
      className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
        listening ? 'bg-rose-500 text-white' : 'btn-secondary !p-0'
      }`}
      aria-label="Ovoz orqali kiritish"
      title="Ovozli buyruq berish (masalan: 'ertaga soat 9 da React o'rganish')"
    >
      {listening && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-xl bg-rose-400 opacity-50" />
      )}
      <HiOutlineMicrophone className="relative h-5 w-5" />
    </motion.button>
  )
}
