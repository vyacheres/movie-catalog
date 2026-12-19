import { Navigate, useLocation } from 'react-router-dom'
import { useAuthReady, useAuthStore } from '../model/authStore'

export default function RequireAuth({ children }) {
  const ready = useAuthReady()
  const name = useAuthStore((s) => s.name)
  const location = useLocation()
  if (!ready) return <p className="note">Загрузка...</p>
  if (!name) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return children
}
