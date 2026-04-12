import React from 'react';

interface VocabularyCardProps {
  kanji: string;
  romaji: string;
  meaning: string;
  usage?: string;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({ kanji, romaji, meaning, usage }) => {
  return (
    <div className="asymmetric-card bg-surface-container-lowest p-5 shadow-sm space-y-3 rounded-[1.5rem_0.75rem_1.5rem_0.75rem]">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-2xl font-bold font-headline leading-tight">{kanji}</p>
          <p className="text-sm text-[#6a0027] text-on-surface-variant font-body">{romaji}</p>
        </div>
        <button className="material-symbols-outlined text-[#EA2D71] hover:scale-110 transition-transform">
          volume_up
        </button>
      </div>
      <div className="pt-3 border-t border-outline-variant/20">
        <p className="text-sm font-bold text-on-surface font-body">{meaning}</p>
        {usage && <p className="text-[10px] text-slate-400 mt-1 font-body">{usage}</p>}
      </div>
    </div>
  );
};

export const VocabularySection: React.FC = () => {
  const vocabularies = [
    {
      kanji: 'こんにちは',
      romaji: 'Konnichiwa',
      meaning: 'Xin chào',
      usage: 'Sử dụng vào ban ngày',
    },
    {
      kanji: 'ありがとう',
      romaji: 'Arigatou',
      meaning: 'Cảm ơn',
      usage: 'Cách nói thông thường',
    },
  ];

  return (
    <div className="bg-surface-container-low p-6 rounded-3xl space-y-6">
      <h2 className="text-xl font-black font-headline text-on-surface">Từ vựng vừa học</h2>
      {vocabularies.map((vocab, idx) => (
        <VocabularyCard key={idx} {...vocab} />
      ))}
      <button className="w-full text-center text-[#EA2D71] font-bold text-sm pt-2 hover:underline font-headline">
        Luyện tập Flashcards
      </button>
    </div>
  );
};
