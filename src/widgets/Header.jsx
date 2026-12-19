import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthReady, useAuthStore } from '../features/auth/model/authStore'
import { useFavStore } from '../features/favorites/model/favStore'

export default function Header() {
  const ready = useAuthReady()
  const name = useAuthStore((s) => s.name)
  const logout = useAuthStore((s) => s.logout)
  const count = useFavStore((s) => s.ids.length)
  const navigate = useNavigate()

  function onLogout() {
    logout()
    navigate('/movies')
  }

  return (
    <header className="top">
      <div className="top-inner">
        <NavLink to="/" className="brand">
          Фильмы
        </NavLink>
        <nav className="menu">
          <NavLink
            to="/movies"
            className={({ isActive }) => (isActive ? 'menu-link on' : 'menu-link')}
          >
            Каталог
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) => (isActive ? 'menu-link on' : 'menu-link')}
          >
            Избранное ({count})
          </NavLink>
          {!ready ? null : name ? (
            <button type="button" className="text-btn" onClick={onLogout}>
              Выйти ({name})
            </button>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => (isActive ? 'menu-link on' : 'menu-link')}
            >
              Войти
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
