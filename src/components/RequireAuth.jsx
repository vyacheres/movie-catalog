import { Navigate } from 'react-router-dom'
import { useAuthReady, useAuthStore } from '../store/authStore'

export default function RequireAuth({ children }) {
  const ready = useAuthReady()
  const name = useAuthStore((s) => s.name)
  if (!ready) return <p className="note">Загрузка...</p>
  if (!name) return <Navigate to="/login" replace />
  return children
}
