import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const key = String(id)
        const ids = get().ids
        const exists = ids.indexOf(key) !== -1
        if (exists) {
          set({ ids: ids.filter((item) => item !== key) })
        } else {
          set({ ids: ids.concat(key) })
        }
      },
      remove: (id) => {
        const key = String(id)
        set({ ids: get().ids.filter((item) => item !== key) })
      },
      clear: () => set({ ids: [] }),
    }),
    { name: 'movie-favs' },
  ),
)
