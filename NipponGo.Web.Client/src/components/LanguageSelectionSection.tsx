import React from 'react';
import vietnamFlag from '../assets/flag/vietnam.png';
import japanFlag from '../assets/flag/japan.png';
import ukFlag from '../assets/flag/united-kingdom.png';
import { translations } from '../utils/i18n';
import { useSelectedLanguage } from '../utils/useSelectedLanguage';

interface LanguageSelectionSectionProps {
  onLanguageSelect: (language: string) => void;
}

export const LanguageSelectionSection: React.FC<LanguageSelectionSectionProps> = ({ onLanguageSelect }) => {
  const { language, updateLanguage } = useSelectedLanguage();

  const languages = [
    { name: 'TIẾNG VIỆT', code: 'VN' as const, flag: vietnamFlag },
    { name: '日本語', code: 'JP' as const, flag: japanFlag },
    { name: 'ENGLISH', code: 'EN' as const, flag: ukFlag },
  ];

  const t = translations[language].languageSelection;

  const handleSelect = (code: 'VN' | 'JP' | 'EN') => {
    updateLanguage(code);
    onLanguageSelect(code);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-270 mx-auto px-6 flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-6xl font-headline font-extrabold tracking-tight text-on-surface leading-[1.2] mb-8">
          {t.title}
        </h1>
        <p className="text-lg text-on-surface-variant font-body leading-relaxed mb-12 max-w-2xl">
          {t.description}
        </p>

        {/* Language Selection Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-2xl">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className="p-8 bg-surface-container-lowest border-3 border-[#edeef0] rounded-2xl transition-all duration-300 transform shadow-[0_5px_0_#edeef0] active:translate-y-1 active:shadow-none cursor-pointer hover:bg-[#f8f8f8]"
            >
              <img src={lang.flag} alt={lang.name} className="w-16 h-12 rounded-lg mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-headline font-bold text-on-surface">{lang.name}</h3>
              <p className="text-2xl font-bold text-on-surface mt-4 text-[#b70051]">
                {t.greetings[lang.code]}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

