import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
  persist(
    (set) => ({
      mode: 'dark',
      toggleTheme: () => set({ mode: 'dark' }),
      setTheme: () => set({ mode: 'dark' }),
    }),
    {
      name: 'theme-storage',
    }
  )
);
