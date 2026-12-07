import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  clearAuthSession,
  getToken,
  getUser,
  login as loginRequest,
  logout as logoutRequest,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getUser())
  const [token, setToken] = useState(() => getToken())

  const syncAuthSession = useCallback((nextUser, nextToken = getToken()) => {
    setUser(nextUser || null)
    setToken(nextToken || null)
  }, [])

  const login = useCallback(
    async (credentials) => {
      const authPayload = await loginRequest(credentials)
      syncAuthSession(authPayload.user, authPayload.token)
      return authPayload
    },
    [syncAuthSession],
  )

  const clearAuth = useCallback(() => {
    clearAuthSession()
    syncAuthSession(null, null)
  }, [syncAuthSession])

  const logout = useCallback(async () => {
    await logoutRequest({ redirect: false })
    syncAuthSession(null, null)
  }, [syncAuthSession])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      login,
      logout,
      clearAuth,
      setUser: (nextUser) => syncAuthSession(nextUser),
      syncAuthSession,
    }),
    [clearAuth, login, logout, syncAuthSession, token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// This hook intentionally lives next to its provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
