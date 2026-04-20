import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { LoadingScreen } from '../components/common/LoadingScreen.jsx'

export function ProtectedRoute({ children }) {
  const { user, isBooting } = useAuth()
  const location = useLocation()

  if (isBooting) {
    return <LoadingScreen label="Restoring your workspace..." />
  }

  if (!user) {
    return <Navigate to="/auth" replace state={{ from: location }} />
  }

  return children
}
