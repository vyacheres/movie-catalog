import { useEffect, useState } from 'react'
import { useDebounce } from '../model/useDebounce'

export default function SearchBox({ onReady }) {
  const [text, setText] = useState('')
  const settled = useDebounce(text, 400)

  useEffect(() => {
    onReady(settled)
  }, [settled, onReady])

  return (
    <label>
      Название
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="например, Дюна"
      />
    </label>
  )
}
