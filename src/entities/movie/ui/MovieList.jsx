import { memo } from 'react'
import MovieCard from './MovieCard'

function MovieList({ films, onRemove, Action }) {
  return (
    <ul className="cards">
      {films.map((film) => (
        <MovieCard key={film.id} film={film} onRemove={onRemove} Action={Action} />
      ))}
    </ul>
  )
}

export default memo(MovieList)
