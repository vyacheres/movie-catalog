import { useEffect, useState } from 'react'

//чтобы поиск лишний раз не обращался к API
export function useDebounce(value, ms) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setSettled(value)
    }, ms)
    return () => clearTimeout(timer)
  }, [value, ms])

  return settled
}
