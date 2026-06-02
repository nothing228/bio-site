import { createContext, useContext, useState, useMemo } from 'react';
import en from '../locales/en.json';
import ru from '../locales/ru.json';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'bio-site-lang';

const locales = { en, ru };

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'ru' ? 'ru' : 'en';
  });

  const t = useMemo(() => locales[lang], [lang]);

  const toggleLanguage = () => {
    setLang((prev) => {
      const next = prev === 'en' ? 'ru' : 'en';
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
      return next;
    });
  };

  const setLanguage = (code) => {
    if (code === 'en' || code === 'ru') {
      setLang(code);
      localStorage.setItem(STORAGE_KEY, code);
      document.documentElement.lang = code;
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
