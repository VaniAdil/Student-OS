import { useCallback, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService.js'
import { AuthContext } from './auth-context.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isBooting, setIsBooting] = useState(true)

  useEffect(() => {
    let active = true

    authService
      .getSession()
      .then((sessionUser) => {
        if (active) setUser(sessionUser)
      })
      .finally(() => {
        if (active) setIsBooting(false)
      })

    return () => {
      active = false
    }
  }, [])

  const signUp = useCallback(async (payload) => {
    const nextUser = await authService.signUp(payload)
    setUser(nextUser)
    return nextUser
  }, [])

  const signIn = useCallback(async (payload) => {
    const nextUser = await authService.signIn(payload)
    setUser(nextUser)
    return nextUser
  }, [])

  const signOut = useCallback(async () => {
    await authService.signOut()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, isBooting, signUp, signIn, signOut }),
    [user, isBooting, signUp, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
