import { memo } from 'react'
import { Link } from 'react-router-dom'

function MovieCard({ film, Action, onRemove }) {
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
      {Action ? <Action id={film.id} /> : null}
      {onRemove ? (
        <button type="button" className="ghost" onClick={() => onRemove(film.id)}>
          Удалить
        </button>
      ) : null}
    </li>
  )
}

export default memo(MovieCard)
