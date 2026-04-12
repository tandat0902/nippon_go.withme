import React from 'react';
import { LandingNavBar } from '../components/LandingNavBar';
import { LandingHeroSection } from '../components/LandingHeroSection';

export const LandingPage: React.FC = () => {
  return (
    <div
      className="bg-white dark:from-slate-900 dark:to-slate-950 min-h-screen flex flex-col font-body text-on-surface"
      style={{
        background: '#ffffff',
      }}
    >
      {/* Navigation */}
      <LandingNavBar />

      {/* Main Content */}
      <main className="flex-1">
        <LandingHeroSection />
      </main>
    </div>
  );
};
