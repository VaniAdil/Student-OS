import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { LoadingScreen } from '../components/common/LoadingScreen.jsx'

export function PublicRoute({ children }) {
  const { user, isBooting } = useAuth()

  if (isBooting) {
    return <LoadingScreen label="Checking your session..." />
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
