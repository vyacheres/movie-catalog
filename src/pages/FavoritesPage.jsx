import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchFilms } from '../entities/movie/api/films'
import { useFavStore } from '../features/favorites/model/favStore'
import MovieList from '../entities/movie/ui/MovieList'

export default function FavoritesPage() {
  const ids = useFavStore((s) => s.ids)
  const remove = useFavStore((s) => s.remove)
  const onRemove = useCallback((id) => remove(id), [remove])

  const query = useQuery({
    queryKey: ['films', '', 'all', 'all'],
    queryFn: () => fetchFilms({ title: '', genre: 'all', year: 'all' }),
  })

  const picked = []
  if (query.data) {
    for (let i = 0; i < query.data.length; i++) {
      if (ids.indexOf(query.data[i].id) !== -1) picked.push(query.data[i])
    }
  }

  return (
    <section>
      <h1>Избранное</h1>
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
          Тут пока пусто. <Link to="/movies">В каталог</Link>
        </p>
      ) : null}
      {picked.length > 0 ? <MovieList films={picked} onRemove={onRemove} /> : null}
    </section>
  )
}
