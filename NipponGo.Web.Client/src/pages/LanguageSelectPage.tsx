import React from 'react';
import { LandingNavBar } from '../components/LandingNavBar';
import { LanguageSelectionSection } from '../components/LanguageSelectionSection';

interface LanguageSelectPageProps {
  onLanguageSelected: () => void;
}

export const LanguageSelectPage: React.FC<LanguageSelectPageProps> = ({ onLanguageSelected }) => {
  const handleLanguageSelect = (language: string) => {
    // Lưu ngôn ngữ được chọn (local storage hoặc state)
    localStorage.setItem('selectedLanguage', language);
    // Chuyển sang LandingPage
    onLanguageSelected();
  };

  return (
    <div
      className="bg-white min-h-screen flex flex-col font-body text-on-surface"
      style={{
        background: '#ffffff',
      }}
    >
      {/* Navigation */}
      <LandingNavBar hideLanguageSelector={true} />

      {/* Main Content */}
      <main className="flex-1">
        <LanguageSelectionSection onLanguageSelect={handleLanguageSelect} />
      </main>
    </div>
  );
};
