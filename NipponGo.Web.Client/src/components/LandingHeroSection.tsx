import React from 'react';
import shibadogsImage from '../assets/shibadogs.png';
import { translations } from '../utils/i18n';
import { useSelectedLanguage } from '../utils/useSelectedLanguage';

export const LandingHeroSection: React.FC = () => {
  const { language } = useSelectedLanguage();
  const t = translations[language].landingPage.hero;

  return (
    <div className="pt-20 pb-10 overflow-hidden">
      <div className="max-w-270 mx-auto px-6 flex flex-col items-center">
        {/* Shibadogs Image */}
        <div className="flex justify-center mb-8 w-full">
          <img
            alt="Cute Shiba Inu dogs illustration"
            className="w-full md:max-w-1/2"
            src={shibadogsImage}
          />
        </div>

        {/* Content Section */}
        <div className="space-y-8 text-center max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-headline font-extrabold tracking-tight text-on-surface leading-[1.2]">
            {t.title}
          </h1>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            <button className="w-full sm:w-auto px-12 py-2 bg-linear-to-br from-[#90003e] to-[#EA2D71] text-white font-headline font-extrabold text-[14px] rounded-xl tracking-wider uppercase shadow-[0_5px_0_#90003e] hover:from-[#b0004d] hover:to-[#ff4d8d] active:translate-y-1 active:shadow-none duration-300 transform cursor-pointer">
              {t.buttonStart}
            </button>
            <button className="w-full sm:w-auto px-12 py-2 bg-surface-container-lowest text-[#EA2D71] font-headline font-extrabold text-[14px] rounded-xl tracking-wider border-2 border-[#edeef0] uppercase shadow-[0_3px_0_#edeef0] hover:bg-[#f3f3f3] active:translate-y-1 active:shadow-none duration-300 transform cursor-pointer">
              {t.buttonSignIn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
