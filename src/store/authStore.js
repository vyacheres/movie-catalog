import { useEffect, useState } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      name: '',
      login: (raw) => {
        set({ name: String(raw || '').trim() })
      },
      logout: () => set({ name: '' }),
    }),
    { name: 'movie-user' },
  ),
)

// чтобы в /favorites не отбрасовало на логин, потому как persist с задержкой подгружает данные
export function useAuthReady() {
  const [ready, setReady] = useState(useAuthStore.persist.hasHydrated())

  useEffect(() => {
    return useAuthStore.persist.onFinishHydration(() => {
      setReady(true)
    })
  }, [])

  return ready
}
