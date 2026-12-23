import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ThemeState {
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;
}

const applyThemeClass = (dark: boolean) => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', dark);
  }
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      darkMode: false,

      toggleDarkMode: () => {
        const next = !get().darkMode;
        applyThemeClass(next);
        set({ darkMode: next });
      },

      setDarkMode: (value) => {
        applyThemeClass(value);
        set({ darkMode: value });
      },
    }),
    {
      name: 'salespulse-theme-storage',
      onRehydrateStorage: () => (state) => {
        if (state) applyThemeClass(state.darkMode);
      },
    }
  )
);
