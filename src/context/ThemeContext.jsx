import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({ isLight: false, toggle: () => {} });

// Light/dark mode — preference is saved in localStorage so it persists across pages.
export function ThemeProvider({ children }) {
  const [isLight, setIsLight] = useState(() => localStorage.getItem('theme') === 'light');

  useEffect(() => {
    document.body.classList.toggle('light-mode', isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  const toggle = () => setIsLight((v) => !v);

  return <ThemeContext.Provider value={{ isLight, toggle }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
