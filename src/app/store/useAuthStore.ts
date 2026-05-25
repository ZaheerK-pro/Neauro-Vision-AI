import { create } from 'zustand'
import type { User } from '@/types'

const AUTH_STORAGE_KEY = 'neauro-auth-user'

function loadPersistedUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  setUser: (user: User | null, remember?: boolean) => void
  logout: () => void
}

const persistedUser = loadPersistedUser()

export const useAuthStore = create<AuthState>((set) => ({
  user: persistedUser,
  isAuthenticated: !!persistedUser,
  setUser: (user, remember = false) => {
    if (user && remember) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
    set({ user, isAuthenticated: !!user })
  },
  logout: () => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    set({ user: null, isAuthenticated: false })
  },
}))
