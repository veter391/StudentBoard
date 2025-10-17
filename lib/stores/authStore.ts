import { create } from 'zustand'
import { UserWithProfile } from '@/types'

interface AuthState {
  user: UserWithProfile | null
  setUser: (user: UserWithProfile | null) => void
  clearUser: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}))
