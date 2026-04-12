import React from 'react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  borderColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, borderColor }) => {
  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    primary: { bg: 'rgb(183 0 81 / 0.1)', text: '#b70051', border: '#b70051' },
    tertiary: { bg: 'rgb(0 107 39 / 0.1)', text: '#006b27', border: '#006b27' },
    secondary: { bg: 'rgb(162 56 87 / 0.1)', text: '#a23857', border: '#a23857' },
  };

  const colors = colorMap[borderColor];

  return (
    <div
      className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
      style={{ borderBottom: '4px solid ' + colors.border }}
    >
      <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6" style={{ backgroundColor: colors.bg }}>
        <span className="material-symbols-outlined text-3xl" style={{ color: colors.text }}>
          {icon}
        </span>
      </div>
      <h3 className="text-xl font-headline font-bold mb-3">{title}</h3>
      <p className="text-on-surface-variant text-sm font-body">{description}</p>
    </div>
  );
};

export const LandingFeaturesSection: React.FC = () => {
  const features = [
    {
      icon: 'auto_stories',
      title: 'Lộ trình cá nhân hóa',
      description: 'Hệ thống AI thông minh giúp bạn tập trung vào những kiến thức cần thiết nhất cho mục tiêu của mình.',
      borderColor: 'primary',
    },
    {
      icon: 'sports_esports',
      title: 'Vui nhộn & Gây nghiện',
      description: 'Học như đang chơi game với hệ thống điểm thưởng, bảng xếp hạng và các thử thách hàng ngày.',
      borderColor: 'tertiary',
    },
    {
      icon: 'groups',
      title: 'Cộng đồng sôi nổi',
      description: 'Giao lưu với các học viên khác, cùng nhau học tập và chia sẻ kinh nghiệm văn hóa Nhật Bản.',
      borderColor: 'secondary',
    },
  ];

  return (
    <div className="max-w-270 mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 w-full text-left">
      {features.map((feature) => (
        <FeatureCard key={feature.title} {...feature} />
      ))}
    </div>
  );
};
