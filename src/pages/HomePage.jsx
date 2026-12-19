import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section className="home">
      <h1>Добро пожаловать в ваш каталог фильмов</h1>
      <p className="about">
        У вас доступна возможность поиска фильмов по названию, и возможность фильтрации фильмов по их жанру и году.
      </p>
      <Link className="home-link" to="/movies">
        Открыть каталог
      </Link>
    </section>
  )
}
