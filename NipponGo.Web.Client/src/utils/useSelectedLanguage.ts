import { useState, useEffect } from 'react';
import { type Language } from './i18n';

export const useSelectedLanguage = () => {
  const [language, setLanguage] = useState<Language>('VN');

  useEffect(() => {
    const saved = localStorage.getItem('selectedLanguage') as Language;
    if (saved && ['VN', 'JP', 'EN'].includes(saved)) {
      setLanguage(saved);
    }
  }, []);

  const updateLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('selectedLanguage', lang);
  };

  return { language, updateLanguage };
};
