import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchFilm } from '../entities/movie/api/films'
import FavButton from '../features/favorites/ui/FavButton'

const MovieReviews = lazy(() => import('../features/reviews/ui/MovieReviews'))

export default function MoviePage() {
  const { id } = useParams()

  const query = useQuery({
    queryKey: ['film', id],
    queryFn: () => fetchFilm(id),
  })

  if (query.isLoading) return <p className="note">Загрузка...</p>

  if (query.isError) {
    return (
      <div className="warn">
        <p>{query.error.message}</p>
        <Link to="/movies">Вернуться в каталог</Link>
      </div>
    )
  }

  const film = query.data

  return (
    <article className="details">
      <p className="back">
        <Link to="/movies">← к каталогу</Link>
      </p>
      <h1>{film.title}</h1>
      <p className="card-meta">
        {film.year}
        <span> · </span>
        {film.genres.join(', ')}
        <span> · </span>
        рейтинг {film.rating}
      </p>
      <p className="about">{film.description}</p>
      <FavButton id={film.id} />

      <Suspense fallback={<p className="note">Отзывы подгружаются...</p>}>
        <MovieReviews film={film} />
      </Suspense>
    </article>
  )
}
