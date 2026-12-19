import { memo } from 'react'
import MovieCard from './MovieCard'

function MovieList({ films, onRemove, extra }) {
  return (
    <ul className="cards">
      {films.map((film) => (
        <MovieCard key={film.id} film={film} onRemove={onRemove}>
          {extra ? extra(film) : null}
        </MovieCard>
      ))}
    </ul>
  )
}

export default memo(MovieList)
