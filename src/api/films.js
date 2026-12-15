//Файл с данными

const films = [
  {
    id: '1',
    title: 'Начало',
    year: 2010,
    genres: ['фантастика', 'триллер'],
    rating: 8.7,
    description:
      'Команда забирается в чужой сон, чтобы подкинуть одну мысль. Чем глубже сон, тем проще забыть, где ты проснулся.',
    reviews: [
      { id: 'r1', author: 'Кирилл', text: 'Финал до сих пор не сходится, но смотрится бодро.' },
    ],
  },
  {
    id: '2',
    title: '1+1',
    year: 2011,
    genres: ['драма', 'комедия'],
    rating: 8.8,
    description:
      'Богатый инвалид берёт в помощники парня из пригорода. Сначала они только мешают друг другу, потом как-то срастаются.',
    reviews: [],
  },
  {
    id: '3',
    title: 'Интерстеллар',
    year: 2014,
    genres: ['фантастика', 'драма'],
    rating: 8.6,
    description:
      'На Земле уже плохо с едой, и пилот улетает искать другую планету. Дома остаётся дочь, время для них идёт по-разному.',
    reviews: [
      { id: 'r2', author: 'Аня', text: 'Долго, но сцена с часами зацепила.' },
    ],
  },
  {
    id: '4',
    title: 'Остров проклятых',
    year: 2010,
    genres: ['триллер', 'детектив'],
    rating: 8.5,
    description:
      'Двое полицейских приезжают на остров с больницей для преступников. Один пациент пропал, и чем дальше допрос, тем страннее персонал.',
    reviews: [],
  },
  {
    id: '5',
    title: 'Волк с Уолл-стрит',
    year: 2013,
    genres: ['драма', 'комедия'],
    rating: 8.2,
    description:
      'Брокер быстро богатеет и так же быстро теряет берега. Фильм длинный и шумный, почти без пауз.',
    reviews: [
      { id: 'r3', author: 'Олег', text: 'Смешно, но к концу уже устаёшь от этого цирка.' },
    ],
  },
  {
    id: '6',
    title: 'Дюна',
    year: 2021,
    genres: ['фантастика'],
    rating: 7.9,
    description:
      'Семью Атрейдес отправляют на пустынную планету, где добывают спайс. Там их уже ждут, и это не дружеский приём.',
    reviews: [],
  },
  {
    id: '7',
    title: 'Паразиты',
    year: 2019,
    genres: ['драма', 'триллер'],
    rating: 8.5,
    description:
      'Бедная семья понемногу устраивается в дом к богатым, каждый на свою должность. Дальше план начинает сыпаться.',
    reviews: [
      { id: 'r4', author: 'Маша', text: 'Ждала комедию, а вышло жёстче.' },
    ],
  },
  {
    id: '8',
    title: 'Ла-Ла Ленд',
    year: 2016,
    genres: ['драма', 'комедия'],
    rating: 7.8,
    description:
      'Музыкант и актриса встречаются в Лос-Анджелесе. Оба хотят карьеру, и из-за этого отношения всё время на грани.',
    reviews: [],
  },
  {
    id: '9',
    title: 'Матрица',
    year: 1999,
    genres: ['фантастика', 'боевик'],
    rating: 8.5,
    description:
      'Хакер узнаёт, что город вокруг него не настоящий. Ему предлагают красную таблетку и сразу кидают в войну с машинами.',
    reviews: [
      { id: 'r5', author: 'Денис', text: 'Старый уже, но погони всё ещё смотрятся.' },
    ],
  },
  {
    id: '10',
    title: 'Большой куш',
    year: 2000,
    genres: ['комедия', 'боевик'],
    rating: 8.3,
    description:
      'После ограбления бриллиантов банда начинает сдавать друг друга. Все говорят быстро и никто никому не верит.',
    reviews: [],
  },
  {
    id: '11',
    title: 'Бойцовский клуб',
    year: 1999,
    genres: ['драма', 'триллер'],
    rating: 8.6,
    description:
      'Офисный служащий не спит и знакомится с Тайлером. Подпольные драки из подвала быстро вылезают на улицу.',
    reviews: [],
  },
  {
    id: '12',
    title: 'Джентльмены',
    year: 2019,
    genres: ['боевик', 'комедия'],
    rating: 8.1,
    description:
      'Американец в Лондоне хочет продать свою наркосеть. Покупатели, журналист и пара банд путают сделку.',
    reviews: [
      { id: 'r6', author: 'Света', text: 'Диалоги смешные, сюжет местами путаный.' },
    ],
  },
]

function pause() {
  const ms = 500 + Math.floor(Math.random() * 301)
  return new Promise(function (resolve) {
    setTimeout(resolve, ms)
  })
}

function copyFilm(film) {
  const reviews = []
  for (let i = 0; i < film.reviews.length; i++) {
    const r = film.reviews[i]
    reviews.push({ id: r.id, author: r.author, text: r.text })
  }
  return {
    id: film.id,
    title: film.title,
    year: film.year,
    genres: film.genres.slice(),
    rating: film.rating,
    description: film.description,
    reviews: reviews,
  }
}

export function listGenres() {
  const genres = []
  for (let i = 0; i < films.length; i++) {
    for (let g = 0; g < films[i].genres.length; g++) {
      const name = films[i].genres[g]
      if (genres.indexOf(name) === -1) genres.push(name)
    }
  }
  genres.sort()
  return genres
}

export function listYears() {
  const years = []
  for (let i = 0; i < films.length; i++) {
    if (years.indexOf(films[i].year) === -1) years.push(films[i].year)
  }
  years.sort(function (a, b) {
    return b - a
  })
  return years
}

export async function fetchFilms({ title, genre, year }) {
  await pause()

  const q = (title || '').trim().toLowerCase()
  // для вывода ошибки
  if (q === 'ошибка') {
    throw new Error('Не удалось загрузить каталог. Попробуйте ещё раз.')
  }

  const out = []
  for (let i = 0; i < films.length; i++) {
    const film = films[i]
    if (q && film.title.toLowerCase().indexOf(q) === -1) continue

    if (genre && genre !== 'all') {
      let hit = false
      for (let g = 0; g < film.genres.length; g++) {
        if (film.genres[g] === genre) hit = true
      }
      if (!hit) continue
    }

    if (year && year !== 'all' && String(film.year) !== String(year)) continue
    out.push(copyFilm(film))
  }

  return out
}

export async function fetchFilm(id) {
  await pause()
  for (let i = 0; i < films.length; i++) {
    if (films[i].id === String(id)) return copyFilm(films[i])
  }
  throw new Error('Фильм не найден')
}

export async function addReview(id, author, text) {
  await pause()
  let film = null
  for (let i = 0; i < films.length; i++) {
    if (films[i].id === String(id)) film = films[i]
  }
  if (!film) throw new Error('Фильм не найден')

  const clean = String(text || '').trim()
  if (!clean) throw new Error('Напишите текст отзыва')

  film.reviews.push({
    id: 'rv-' + Date.now(),
    author: author && author.trim() ? author.trim() : 'Гость',
    text: clean,
  })

  return copyFilm(film)
}
