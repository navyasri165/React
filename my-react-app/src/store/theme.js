import { useCallback, useEffect, useMemo, useState } from 'react';

export default function useTheme() {
  const initialTheme = useMemo(() => {
    const saved = localStorage.getItem('cv_theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  }, []);

  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    localStorage.setItem('cv_theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}


