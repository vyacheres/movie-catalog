import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addReview, fetchFilm } from '../api/films'
import { useAuthStore } from '../store/authStore'
import { useFavorites } from '../hooks/useFavorites'

export default function MoviePage() {
  const { id } = useParams()
  const name = useAuthStore((s) => s.name)
  const fav = useFavorites()
  const client = useQueryClient()
  const [text, setText] = useState('')
  const [localErr, setLocalErr] = useState('')

  const query = useQuery({
    queryKey: ['film', id],
    queryFn: () => fetchFilm(id),
  })

  const mutation = useMutation({
    mutationFn: (body) => addReview(id, body.author, body.text),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['film', id] })
      setText('')
      setLocalErr('')
    },
  })

  function sendReview(e) {
    e.preventDefault()
    const clean = text.trim()
    if (!clean) {
      setLocalErr('Напишите хоть пару слов')
      return
    }
    setLocalErr('')
    mutation.mutate({ author: name || 'Гость', text: clean })
  }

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
  const inFav = fav.has(film.id)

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
      <button type="button" onClick={() => fav.toggle(film.id)}>
        {inFav ? 'Убрать из избранного' : 'В избранное'}
      </button>

      <h2 className="sub">Отзывы</h2>
      {film.reviews.length === 0 ? <p className="note">Пока никто не написал.</p> : null}
      <ul className="reviews">
        {film.reviews.map((item) => (
          <li key={item.id}>
            <b>{item.author}</b>
            <span> — {item.text}</span>
          </li>
        ))}
      </ul>

      <form className="review-form" onSubmit={sendReview}>
        <label>
          Ваш отзыв
          <textarea
            rows="3"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={name ? 'пишет ' + name : 'без авторизации'}
          />
        </label>
        {localErr ? <p className="err">{localErr}</p> : null}
        {mutation.isError ? <p className="err">{mutation.error.message}</p> : null}
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Отправка...' : 'Оставить отзыв'}
        </button>
      </form>
    </article>
  )
}
