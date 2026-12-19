import { useCallback, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchFilms, listGenres, listYears } from '../entities/movie/api/films'
import SearchBox from '../features/search/ui/SearchBox'
import FavButton from '../features/favorites/ui/FavButton'
import MovieList from '../entities/movie/ui/MovieList'

export default function MoviesPage() {
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('all')
  const [year, setYear] = useState('all')

  const onReady = useCallback((value) => {
    setTitle(value)
  }, [])

  const genres = listGenres()
  const years = listYears()

  const query = useQuery({
    queryKey: ['films', title, genre, year],
    queryFn: () => fetchFilms({ title, genre, year }),
  })

  return (
    <section>
      <h1>Каталог</h1>
      <div className="filters">
        <SearchBox onReady={onReady} />
        <label>
          Жанр
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="all">все</option>
            {genres.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Год
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="all">все</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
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

      {query.isSuccess && query.data.length === 0 ? (
        <p className="note">Ничего не найдено</p>
      ) : null}

      {query.isSuccess && query.data.length > 0 ? (
        <MovieList films={query.data} extra={(film) => <FavButton id={film.id} />} />
      ) : null}
    </section>
  )
}
