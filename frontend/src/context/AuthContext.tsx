import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '@/types'
import api from '@/services/api'

interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('trackon_token')
    const storedUser = localStorage.getItem('trackon_user')
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
      api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Demo login - in prod this calls the API
    if (email === 'admin@trackon.in' && password === 'admin123') {
      const mockUser: User = { _id: 'u1', name: 'Admin User', email, role: 'admin', isActive: true, createdAt: new Date().toISOString() }
      const mockToken = 'demo-jwt-token'
      setToken(mockToken)
      setUser(mockUser)
      localStorage.setItem('trackon_token', mockToken)
      localStorage.setItem('trackon_user', JSON.stringify(mockUser))
      api.defaults.headers.common['Authorization'] = `Bearer ${mockToken}`
      return
    }
    // Try actual API
    const response = await api.post('/auth/login', { email, password })
    const { token: newToken, user: newUser } = response.data
    setToken(newToken)
    setUser(newUser)
    localStorage.setItem('trackon_token', newToken)
    localStorage.setItem('trackon_user', JSON.stringify(newUser))
    api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('trackon_token')
    localStorage.removeItem('trackon_user')
    delete api.defaults.headers.common['Authorization']
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
