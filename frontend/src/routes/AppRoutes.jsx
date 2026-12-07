import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { FavoritesProvider } from '../context/FavoritesContext'
import AdminRoutes from './AdminRoutes'
import ClientRoutes from './ClientRoutes'

function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FavoritesProvider>
          <Routes>
            {ClientRoutes()}
            {AdminRoutes()}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </FavoritesProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppRoutes
