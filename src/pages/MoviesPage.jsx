import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchFilms, listGenres, listYears } from '../api/films'
import { useDebounce } from '../hooks/useDebounce'
import MovieCard from '../components/MovieCard'

export default function MoviesPage() {
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('all')
  const [year, setYear] = useState('all')
  const debounced = useDebounce(title, 400)

  const genres = listGenres()
  const years = listYears()

  const query = useQuery({
    queryKey: ['films', debounced, genre, year],
    queryFn: () => fetchFilms({ title: debounced, genre, year }),
  })

  return (
    <section>
      <h1>Каталог</h1>
      <div className="filters">
        <label>
          Название
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="например, Дюна"
          />
        </label>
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
        <ul className="cards">
          {query.data.map((film) => (
            <MovieCard key={film.id} film={film} />
          ))}
        </ul>
      ) : null}
    </section>
  )
}
