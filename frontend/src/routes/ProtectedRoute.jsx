import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import useFavorites from '../hooks/useFavorites'

function ProtectedRoute({ requireAdmin = false }) {
  const location = useLocation()
  const { token, user } = useAuth()
  const userKey = user?.id ?? user?.email ?? user?.role
  const { loadFavorites } = useFavorites()

  useEffect(() => {
    if (token && userKey) {
      loadFavorites()
    }
  }, [loadFavorites, token, userKey])

  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/home" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
