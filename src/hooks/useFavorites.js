import { useFavoritesStore } from '../store/favStore'

export function useFavorites() {
  const ids = useFavoritesStore((s) => s.ids)
  const toggle = useFavoritesStore((s) => s.toggle)
  const remove = useFavoritesStore((s) => s.remove)
  const clear = useFavoritesStore((s) => s.clear)

  function has(id) {
    return ids.indexOf(String(id)) !== -1
  }

  return {
    ids,
    count: ids.length,
    has,
    toggle,
    remove,
    clear,
  }
}
