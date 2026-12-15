import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchFilms } from '../api/films'
import { useFavorites } from '../hooks/useFavorites'
import MovieCard from '../components/MovieCard'

export default function FavoritesPage() {
  const fav = useFavorites()

  const query = useQuery({
    queryKey: ['films', '', 'all', 'all'],
    queryFn: () => fetchFilms({ title: '', genre: 'all', year: 'all' }),
  })

  const picked = []
  if (query.data) {
    for (let i = 0; i < query.data.length; i++) {
      if (fav.has(query.data[i].id)) picked.push(query.data[i])
    }
  }

  return (
    <section>
      <div className="row-title">
        <h1>Избранное</h1>
        {picked.length > 0 ? (
          <button type="button" className="ghost" onClick={fav.clear}>
            Очистить всё
          </button>
        ) : null}
      </div>

      {query.isLoading ? <p className="note">Загрузка...</p> : null}

      {query.isError ? (
        <div className="warn">
          <p>{query.error.message}</p>
          <button type="button" onClick={() => query.refetch()}>
            Повторить
          </button>
        </div>
      ) : null}

      {query.isSuccess && picked.length === 0 ? (
        <p className="note">
          Тут пока пусто. <Link to="/movies">Открыть каталог</Link>
        </p>
      ) : null}

      {picked.length > 0 ? (
        <ul className="cards">
          {picked.map((film) => (
            <MovieCard key={film.id} film={film} onRemove={fav.remove} />
          ))}
        </ul>
      ) : null}
    </section>
  )
}
