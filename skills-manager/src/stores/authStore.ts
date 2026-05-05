import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  
  // Actions
  login: (user: User) => void
  logout: () => void
  setLoading: (loading: boolean) => void
  addFavorite: (skillId: string) => void
  removeFavorite: (skillId: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      setLoading: (isLoading) => set({ isLoading }),
      
      addFavorite: (skillId) => {
        const { user } = get()
        if (user && !user.favorites.includes(skillId)) {
          set({
            user: {
              ...user,
              favorites: [...user.favorites, skillId],
            },
          })
        }
      },
      
      removeFavorite: (skillId) => {
        const { user } = get()
        if (user) {
          set({
            user: {
              ...user,
              favorites: user.favorites.filter(id => id !== skillId),
            },
          })
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)
