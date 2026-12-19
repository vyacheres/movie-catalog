import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addReview } from '../../../entities/movie/api/films'
import { useAuthStore } from '../../auth/model/authStore'

export default function MovieReviews({ film }) {
  const name = useAuthStore((s) => s.name)
  const client = useQueryClient()
  const [text, setText] = useState('')
  const [localErr, setLocalErr] = useState('')

  const mutation = useMutation({
    mutationFn: (body) => addReview(film.id, body.author, body.text),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['film', film.id] })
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

  return (
    <div>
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
            placeholder={name ? 'пишет ' + name : 'можно без входа'}
          />
        </label>
        {localErr ? <p className="err">{localErr}</p> : null}
        {mutation.isError ? <p className="err">{mutation.error.message}</p> : null}
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Отправка...' : 'Оставить отзыв'}
        </button>
      </form>
    </div>
  )
}
