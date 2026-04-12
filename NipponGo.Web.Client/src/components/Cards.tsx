import React from 'react';

interface ProgressCardProps {
  title: string;
  percentage: number;
  description: string;
}

interface StreakCardProps {
  days: number;
}

interface LessonCardProps {
  title: string;
  description: string;
  progress: number;
  category: string;
  imageUrl: string;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({ title, percentage, description }) => {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-outline-variant/10">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-[#6a0027] text-on-surface-variant font-headline">{title}</h3>
        <span className="text-[#EA2D71] font-bold">{percentage}%</span>
      </div>
      <div className="h-4 w-full bg-slate-200/60 rounded-full overflow-hidden mb-4 relative shadow-inner">
        <div
          className="h-full bg-[#EA2D71] rounded-full transition-all duration-700 ease-out relative shadow-[0_2px_10px_rgba(234,45,113,0.3)]"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="text-sm text-slate-500 font-body">{description}</p>
    </div>
  );
};

export const StreakCard: React.FC<StreakCardProps> = ({ days }) => {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-outline-variant/10 flex items-center justify-between">
      <div>
        <h3 className="font-bold text-[#6a0027] text-on-surface-variant font-headline mb-1">Chuỗi ngày học</h3>
        <p className="text-3xl font-black text-on-surface font-headline">{days} ngày</p>
        <p className="text-xs text-[#047a16] font-bold mt-2 flex items-center gap-1 font-headline">
          <span className="material-symbols-outlined text-sm">trending_up</span>
          Kỷ lục mới!
        </p>
      </div>
      <div className="w-16 h-16 bg-[#EA2D71]/10 text-[#EA2D71] rounded-2xl flex items-center justify-center">
        <span
          className="material-symbols-outlined text-primary text-4xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          local_fire_department
        </span>
      </div>
    </div>
  );
};

export const LessonCard: React.FC<LessonCardProps> = ({
  title,
  description,
  progress,
  category,
  imageUrl,
}) => {
  return (
    <div className="group bg-surface-container-lowest p-5 rounded-2xl shadow-sm border-outline-variant/10 hover:shadow-xl transition-all duration-300">
      <div className="flex gap-4 mb-4">
        <div className="w-20 h-20 rounded-xl bg-surface-container overflow-hidden shrink-0">
          <img alt={title} className="w-full h-full object-cover" src={imageUrl} />
        </div>
        <div className="flex-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#EA2D71] mb-1 block font-headline">
            {category}
          </span>
          <h3 className="font-bold text-lg mb-1 leading-tight group-hover:text-primary transition-colors font-headline">
            {title}
          </h3>
          <p className="text-sm text-slate-500 font-body">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
          <div className="h-full bg-[#047a16]" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="text-xs font-bold text-on-surface-variant font-headline">{progress}%</span>
      </div>
    </div>
  );
};
