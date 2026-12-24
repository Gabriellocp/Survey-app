import { createContext, useEffect, useState, type ReactNode } from "react";

type Theme = 'dark' | 'light';
interface IPreferencesContextProps {
  theme: Theme,
  language: 'en' | 'br' | 'es',
  toggleTheme: () => void,
}
export const PreferencesContext = createContext({} as IPreferencesContextProps);
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('app-theme') || 'dark') as Theme
  });
  const handleToggleTheme = () => {
    let newTheme: Theme;
    if (theme === 'light') {
      newTheme = 'dark'
    } else {
      newTheme = 'light'
    }
    localStorage.setItem('app-theme', newTheme);
    setTheme(newTheme);
  };
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);
  return <PreferencesContext.Provider value={{
    theme,
    language: 'en',
    toggleTheme: handleToggleTheme
  }}>
    {children}
  </PreferencesContext.Provider>
}