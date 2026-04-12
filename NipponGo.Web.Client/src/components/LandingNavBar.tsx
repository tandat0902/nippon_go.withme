import React, { useState, useRef, useEffect } from 'react';
import vietnamFlag from '../assets/flag/vietnam.png';
import japanFlag from '../assets/flag/japan.png';
import ukFlag from '../assets/flag/united-kingdom.png';
import { translations } from '../utils/i18n';
import { useSelectedLanguage } from '../utils/useSelectedLanguage';

interface LandingNavBarProps {
  hideLanguageSelector?: boolean;
}

export const LandingNavBar: React.FC<LandingNavBarProps> = ({ hideLanguageSelector = false }) => {
  const { language, updateLanguage } = useSelectedLanguage();
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages = [
    { name: 'TIẾNG VIỆT', code: 'VN' as const, flag: vietnamFlag },
    { name: '日本語', code: 'JP' as const, flag: japanFlag },
    { name: 'ENGLISH', code: 'EN' as const, flag: ukFlag },
  ];

  const currentLanguageName = languages.find((l) => l.code === language)?.name || 'TIẾNG VIỆT';
  const currentFlag = languages.find((l) => l.code === language)?.flag || vietnamFlag;
  const t = translations[language].landingPage.navBar;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/20 dark:bg-slate-900/80 backdrop-blur-[20px] shadow-[0_8px_30px_rgba(234,45,113,0.05)]">
      <div className="max-w-270 mx-auto flex justify-between items-center py-5 px-6">
        <div className="text-4xl font-black tracking-tighter text-[#EA2D71] dark:text-rose-500 font-headline">
          nippongo!
        </div>

        <div className="md:flex items-center gap-8">
          {/* Language Selector - Split Layout */}
          {!hideLanguageSelector && (
            <div className="flex items-center gap-4 w-full max-w-80 justify-end">
              {/* Left: Language Label */}
              <div className="hidden md:flex items-center gap-2 text-1xs font-bold tracking-widest text-neutral-500 font-label whitespace-nowrap">
                <span className="material-symbols-outlined text-[18px] shrink-0">language</span>
                <span className="whitespace-nowrap">{t.languageLabel}</span>
              </div>

              {/* Right: Language Selector Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  className="w-50 flex items-center justify-between gap-2 text-1xs font-bold tracking-widest text-neutral-700 dark:text-neutral-300 transition-all font-label cursor-pointer px-3 py-1.5 rounded-lg bg-neutral-100 dark:hover:bg-neutral-700 whitespace-nowrap"
                  onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                >
                  <div className="flex items-center gap-2">
                    <img src={currentFlag} alt="Flag" className="w-6 h-4 rounded-sm object-cover shrink-0" />
                    <span className="whitespace-nowrap">{currentLanguageName}</span>
                  </div>
                  <span className={`material-symbols-outlined text-[16px] transition-transform duration-200 shrink-0 ${showLanguageDropdown ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>

                {/* Dropdown Menu */}
                {showLanguageDropdown && (
                  <div className="absolute top-full right-0 mt-1 bg-white dark:bg-slate-800 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg py-2 min-w-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.name}
                        className={`w-full text-left px-4 py-2 text-sm font-label flex items-center gap-3 transition-colors ${
                          language === lang.code
                            ? 'bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-300 font-bold'
                            : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                        }`}
                        onClick={() => {
                          updateLanguage(lang.code);
                          setShowLanguageDropdown(false);
                        }}
                      >
                        <img src={lang.flag} alt="Flag" className="w-6 h-4 rounded-sm object-cover" />
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
