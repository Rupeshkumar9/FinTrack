'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
  
const STORAGE_KEY = 'fintrack-dashboard-theme';
const THEME_EVENT = 'fintrack-theme-change';

const DashboardThemeContext = createContext({
  theme: 'light',
  isLight: true,
  setTheme: () => {},
  toggleTheme: () => {},
});

export const useDashboardTheme = () => useContext(DashboardThemeContext);

function subscribe(callback) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getServerSnapshot() {
  return 'light';
}

export function DashboardThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = (nextTheme) => {
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <DashboardThemeContext.Provider
      value={{
        theme,
        isLight: theme === 'light',
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </DashboardThemeContext.Provider>
  );
}
