import { useFavStore } from '../model/favStore'

export default function FavButton({ id }) {
  const on = useFavStore((s) => s.ids.indexOf(String(id)) !== -1)
  const toggle = useFavStore((s) => s.toggle)

  return (
    <button type="button" className="ghost" onClick={() => toggle(id)}>
      {on ? 'В избранном' : 'В избранное'}
    </button>
  )
}
