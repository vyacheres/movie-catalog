import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useFavStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const key = String(id)
        const ids = get().ids
        if (ids.indexOf(key) !== -1) {
          set({ ids: ids.filter((item) => item !== key) })
        } else {
          set({ ids: ids.concat(key) })
        }
      },
      remove: (id) => {
        const key = String(id)
        set({ ids: get().ids.filter((item) => item !== key) })
      },
    }),
    { name: 'movie-catalog-favs' },
  ),
)
