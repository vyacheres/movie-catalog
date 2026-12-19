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
    { name: 'movie-catalog-user' },
  ),
)

// persist поднимает имя не сразу
export function useAuthReady() {
  const [ready, setReady] = useState(useAuthStore.persist.hasHydrated())

  useEffect(() => {
    return useAuthStore.persist.onFinishHydration(() => {
      setReady(true)
    })
  }, [])

  return ready
}
