import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthReady, useAuthStore } from '../store/authStore'

export default function LoginPage() {
  const ready = useAuthReady()
  const name = useAuthStore((s) => s.name)
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [err, setErr] = useState('')

  if (!ready) return <p className="note">Загрузка...</p>
  if (name) return <Navigate to="/movies" replace />

  function onSubmit(e) {
    e.preventDefault()
    const next = value.trim()
    if (!next) {
      setErr('Введите имя пользователя')
      return
    }
    login(next)
    navigate('/movies', { replace: true })
  }

  return (
    <section className="login">
      <h1>Вход</h1>
      <form onSubmit={onSubmit}>
        <label>
          Имя пользователя
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="username"
          />
        </label>
        {err ? <p className="err">{err}</p> : null}
        <button type="submit">Войти</button>
      </form>
    </section>
  )
}
