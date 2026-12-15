import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section>
      <h1>404</h1>
      <p className="note">Такой страницы нет.</p>
      <Link to="/movies">В каталог</Link>
    </section>
  )
}
