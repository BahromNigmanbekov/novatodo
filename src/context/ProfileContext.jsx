import { createContext, useContext, useState, useEffect } from 'react'

const ProfileContext = createContext(null)
const STORAGE_KEY = 'nova-profile'

const DEFAULT_PROFILE = {
  name: 'Foydalanuvchi',
  email: 'user@nova.app',
  bio: 'Har kuni bir qadam oldinga.',
  avatar: '',
  location: 'Tashkent, UZ'
}

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE
    } catch {
      return DEFAULT_PROFILE
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  }, [profile])

  const updateProfile = (patch) => setProfile((p) => ({ ...p, ...patch }))

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
