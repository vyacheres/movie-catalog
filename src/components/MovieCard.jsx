import { Link } from 'react-router-dom'

export default function MovieCard({ film, onRemove }) {
  return (
    <li className="card">
      <h2 className="card-title">
        <Link to={'/movies/' + film.id}>{film.title}</Link>
      </h2>
      <p className="card-meta">
        {film.year}
        <span> · </span>
        {film.genres.join(', ')}
        <span> · </span>
        рейтинг {film.rating}
      </p>
      {onRemove ? (
        <button type="button" className="ghost" onClick={() => onRemove(film.id)}>
          Удалить
        </button>
      ) : null}
    </li>
  )
}
