import { useState, useEffect } from 'react';
import { type Language } from './i18n';

export const useSelectedLanguage = () => {
  const [language, setLanguage] = useState<Language>('VN');

  // Listen for language changes from other components/tabs
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('selectedLanguage') as Language;
      if (saved && ['VN', 'JP', 'EN'].includes(saved)) {
        setLanguage(saved);
      }
    };

    // Initial load
    handleStorageChange();

    // Listen for storage changes (when updated from other windows/tabs)
    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-tab updates
    window.addEventListener('languageChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChange', handleStorageChange);
    };
  }, []);

  const updateLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('selectedLanguage', lang);
    // Dispatch custom event to notify other components in same tab
    window.dispatchEvent(new Event('languageChange'));
  };

  return { language, updateLanguage };
};
