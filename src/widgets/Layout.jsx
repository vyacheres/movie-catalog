import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import ErrorBoundary from '../shared/ui/ErrorBoundary'

export default function Layout() {
  const location = useLocation()

  return (
    <div>
      <Header />
      <main className="wrap">
        <ErrorBoundary key={location.pathname}>
          <Suspense fallback={<p className="note">Загрузка...</p>}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}
