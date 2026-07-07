import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm, WiFog, WiDayCloudyHigh } from 'react-icons/wi'
import { HiOutlineLocationMarker } from 'react-icons/hi'

const TASHKENT = { lat: 41.2995, lon: 69.2401, name: 'Tashkent' }

function codeToInfo(code) {
  if (code === 0) return { label: 'Ochiq osmon', Icon: WiDaySunny }
  if ([1, 2].includes(code)) return { label: 'Qisman bulutli', Icon: WiDayCloudyHigh }
  if (code === 3) return { label: 'Bulutli', Icon: WiCloud }
  if ([45, 48].includes(code)) return { label: 'Tumanli', Icon: WiFog }
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return { label: "Yomg'irli", Icon: WiRain }
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Qorli', Icon: WiSnow }
  if ([95, 96, 99].includes(code)) return { label: "Momaqaldiroqli", Icon: WiThunderstorm }
  return { label: 'Ob-havo', Icon: WiCloud }
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null)
  const [locationName, setLocationName] = useState(TASHKENT.name)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const load = async (lat, lon) => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
        )
        const data = await res.json()
        if (!cancelled) setWeather(data)
      } catch {
        if (!cancelled) setWeather(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocationName('Joriy joylashuv')
          load(pos.coords.latitude, pos.coords.longitude)
        },
        () => load(TASHKENT.lat, TASHKENT.lon),
        { timeout: 5000 }
      )
    } else {
      load(TASHKENT.lat, TASHKENT.lon)
    }

    return () => { cancelled = true }
  }, [])

  const current = weather?.current
  const { label, Icon } = codeToInfo(current?.weather_code ?? 0)
  const maxT = weather?.daily?.temperature_2m_max?.[0]
  const minT = weather?.daily?.temperature_2m_min?.[0]

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="card relative overflow-hidden p-5"
    >
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-accent-500/10 blur-2xl" />
      <div className="relative flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1 text-xs font-medium text-slate-400">
            <HiOutlineLocationMarker className="h-3.5 w-3.5" />
            {locationName}
          </div>
          {loading ? (
            <p className="mt-2 text-sm text-slate-400">Yuklanmoqda...</p>
          ) : current ? (
            <>
              <p className="mt-1 font-display text-3xl font-bold">{Math.round(current.temperature_2m)}°C</p>
              <p className="text-sm text-slate-400">{label}</p>
              {(maxT !== undefined) && (
                <p className="mt-1 text-xs text-slate-400">
                  Bugun: {Math.round(minT)}° / {Math.round(maxT)}°
                </p>
              )}
            </>
          ) : (
            <p className="mt-2 text-sm text-slate-400">Ob-havo ma'lumoti topilmadi</p>
          )}
        </div>
        <Icon className="h-16 w-16 text-accent-500" />
      </div>
    </motion.div>
  )
}
