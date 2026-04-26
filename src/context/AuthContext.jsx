import React, { createContext, useState, useEffect } from 'react'
import { authService } from '../services/authService'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Initialize auth state from session storage
  useEffect(() => {
    const session = authService.getCurrentSession()
    if (session) {
      setUser(session.user)
      setToken(session.token)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const { user: userData, token: authToken } = await authService.login(
        email,
        password
      )
      setUser(userData)
      setToken(authToken)
      return { user: userData, token: authToken }
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const signup = async (email, password, name, phone) => {
    setLoading(true)
    setError(null)
    try {
      const { user: userData, token: authToken } = await authService.signup(
        email,
        password,
        name,
        phone
      )
      setUser(userData)
      setToken(authToken)
      return { user: userData, token: authToken }
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    setLoading(true)
    try {
      await authService.logout()
      setUser(null)
      setToken(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook for using auth context
export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
