# Каталог фильмов

Первая версия проекта хранится в архивном репозитории [movies-catalog](https://github.com/vyacheres/movies-catalog).

Каталог фильмов с поиском по названию и фильтрами по жанру и году. 

## Технологии, которые были зайдествованы для разработки

- React
- Vite
- React Router
- Zustand
- TanStack Query

## Структура проекта

```
movie-catalog/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── app/
    │   ├── App.jsx
    │   ├── router.jsx
    │   └── styles.css
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── MoviesPage.jsx
    │   ├── MoviePage.jsx
    │   ├── FavoritesPage.jsx
    │   ├── LoginPage.jsx
    │   └── NotFoundPage.jsx
    ├── widgets/
    │   ├── Header.jsx
    │   └── Layout.jsx
    ├── features/
    │   ├── auth/
    │   │   ├── model/authStore.js
    │   │   └── ui/RequireAuth.jsx
    │   ├── favorites/
    │   │   ├── model/favStore.js
    │   │   └── ui/FavButton.jsx
    │   ├── search/
    │   │   ├── model/useDebounce.js
    │   │   └── ui/SearchBox.jsx
    │   └── reviews/
    │       └── ui/MovieReviews.jsx
    ├── entities/
    │   └── movie/
    │       ├── api/films.js
    │       └── ui/
    │           ├── MovieCard.jsx
    │           └── MovieList.jsx
    └── shared/
        └── ui/ErrorBoundary.jsx
```

## Запуск

Для запуска потребуется Node.js.

```
npm install (для подкачки зависимостей)
npm run dev (для запуска проекта)
```

После старта запускается локальный сервер и в терминале будет адрес, обычно http://localhost:5173 копируйте его и вставляйте в браузере.
