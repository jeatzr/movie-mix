import { createBrowserRouter, Outlet } from 'react-router'
import { MainLayout } from './components/templates/MainLayout/MainLayout'
import { AuthPage } from './pages/AuthPage/AuthPage'
import { SearchPage } from './pages/SearchPage/SearchPage'
import { WatchlistPage } from './pages/WatchlistPage/WatchlistPage'

export const router = createBrowserRouter([
  {
    element: <MainLayout><Outlet /></MainLayout>,
    errorElement: <MainLayout><p role="alert">No se ha podido cargar la página. <a href={import.meta.env.BASE_URL}>Volver al inicio</a></p></MainLayout>,
    children: [
      {
        element: <AuthPage />,
        children: [
          { path: '/', element: <SearchPage /> },
          { path: '/watchlist', element: <WatchlistPage /> },
        ],
      },
    ],
  },
], { basename: import.meta.env.BASE_URL })
