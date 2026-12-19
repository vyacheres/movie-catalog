import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuthReady, useAuthStore } from '../features/auth/model/authStore'

export default function LoginPage() {
  const ready = useAuthReady()
  const name = useAuthStore((s) => s.name)
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const location = useLocation()
  const [value, setValue] = useState('')
  const [err, setErr] = useState('')
  const next = location.state && location.state.from ? location.state.from : '/movies'

  if (!ready) return <p className="note">Загрузка...</p>
  if (name) return <Navigate to={next} replace />

  function onSubmit(e) {
    e.preventDefault()
    const clean = value.trim()
    if (!clean) {
      setErr('Введите имя пользователя')
      return
    }
    login(clean)
    navigate(next, { replace: true })
  }

  return (
    <section className="login">
      <h1>Вход</h1>
      <form onSubmit={onSubmit}>
        <label>
          Имя пользователя
          <input value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
        {err ? <p className="err">{err}</p> : null}
        <button type="submit">Войти</button>
      </form>
    </section>
  )
}
