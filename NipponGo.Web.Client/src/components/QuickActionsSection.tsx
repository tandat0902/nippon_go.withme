import React from 'react';

interface QuickActionProps {
  icon: string;
  label: string;
  color: string;
}

const QuickActionButton: React.FC<QuickActionProps> = ({ icon, label, color }) => {
  return (
    <button className="w-full flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl border-outline-variant/10 hover:bg-primary-fixed shadow-xs transition-colors text-left group font-headline">
      <span
        className={`material-symbols-outlined ${color} bg-[#EA2D71]/10 p-2 rounded-lg group-hover:bg-white transition-colors`}
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        {icon}
      </span>
      <span className="font-bold text-on-surface-variant">{label}</span>
    </button>
  );
};

export const QuickActionsSection: React.FC = () => {
  const actions = [
    { icon: 'play_circle', label: 'Tiếp tục bài học', color: 'text-[#EA2D71]' },
    { icon: 'history', label: 'Ôn tập', color: 'text-[#EA2D71]' },
    { icon: 'extension', label: 'Làm quiz', color: 'text-[#01a419]' },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-black font-headline text-on-surface">Hành động nhanh</h2>
      <div className="space-y-3">
        {actions.map((action) => (
          <QuickActionButton key={action.label} {...action} />
        ))}
      </div>
    </div>
  );
};
