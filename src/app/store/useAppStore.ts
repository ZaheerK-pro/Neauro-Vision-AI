import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  splashComplete: boolean
  setSplashComplete: (value: boolean) => void
  soundEnabled: boolean
  toggleSound: () => void
  reducedMotion: boolean
  setReducedMotion: (value: boolean) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      splashComplete: false,
      setSplashComplete: (value) => set({ splashComplete: value }),
      soundEnabled: false,
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      reducedMotion: false,
      setReducedMotion: (value) => set({ reducedMotion: value }),
    }),
    {
      name: 'neauro-vision-storage',
      partialize: (state) => ({
        splashComplete: state.splashComplete,
        soundEnabled: state.soundEnabled,
      }),
    },
  ),
)
