import { useEffect, useState } from 'react'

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
