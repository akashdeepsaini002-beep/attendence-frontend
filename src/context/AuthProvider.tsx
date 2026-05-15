import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuthUser, UserRole } from '../types'
import { AuthContext } from './AuthContext'
import { loginUser, registerUser } from '../services/api'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(false)

  const login = async (email: string, password: string, role: UserRole) => {
    setLoading(true)
    const response = await loginUser({ email, password, role })
    setUser(response.user)
    setLoading(false)
  }

  const register = async (name: string, email: string, password: string, role: UserRole) => {
    setLoading(true)
    const response = await registerUser({ name, email, password, role })
    setUser(response.user)
    setLoading(false)
  }

  const logout = () => {
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
