import { createContext } from 'react'
import type { AuthUser, UserRole } from '../types'

export interface AuthContextValue {
  user: AuthUser | null
  loading: boolean
  login: (email: string, password: string, role: UserRole) => Promise<void>
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)