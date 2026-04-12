import React from 'react';
import { TopNavBar } from '../components/TopNavBar';
import { SideNavBar } from '../components/SideNavBar';
import { WelcomeSection } from '../components/WelcomeSection';
import { ProgressCard, StreakCard, LessonCard } from '../components/Cards';
import { QuickActionsSection } from '../components/QuickActionsSection';
import { VocabularySection } from '../components/VocabularySection';
import { AchievementBanner } from '../components/AchievementBanner';
import { BottomNavBar } from '../components/BottomNavBar';

export const HomePage: React.FC = () => {
  const lessonCards = [
    {
      title: 'Bảng chữ cái Hiragana',
      description: 'Tìm hiểu các nguyên âm cơ bản',
      progress: 75,
      category: 'Cơ bản 1',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBXkhmcBWM5JJULbnOhy3bUI05weIuJcKwi9s7U99ELuRpxO8ERgp-P0K4dC1xsR25ZhG5G_2B-iu91BkGHu4EWF9JLjCty3Jl4-4hVZGaywvaTYj0GVsHKH-QgqIvl9VR221iA8UuGVCln-wQ8rCFir7uYLvxkGBs7U9lBOckVGMNTVx3Qy09Sq0oO82MdkzMZpSZTTd_SuZ9b2q-N-23CQaY70AmeMGehMcUlOxRqcFZcNNZWlMrIZyIByROROF-SzcMMKxxyN-Wz',
    },
    {
      title: 'Chào hỏi cơ bản',
      description: 'Cách chào hỏi trong các ngữ cảnh',
      progress: 25,
      category: 'Giao tiếp',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAzk0-x0yeMc4VHatjOyK3NZbxHAOHVgCkXgwWgALjY_33TnE3Uab3AFiJjnzBORZAgliYyS4C9Q16AkoXT5JWbA0bkVYFXlhD02Epu_G3pDh179pEcENb6o1aviKp9KnKq2uL5lB2UnvU-ixbASsw-YJLFxx4euHkFpit435WwTcwUIyzjyM09ZsOmD16xCC949pEdmAPZsnakACIAJUNaF8JuNhrriq4ptdARTJK2wFJhtbH7PtBGcNJxYF-T7DAXIiEOwqO_gLki',
    },
  ];

  return (
    <div className="bg-surface min-h-screen font-body text-on-surface">
      {/* Navigation */}
      <TopNavBar />
      <SideNavBar />

      {/* Main Content */}
      <main className="lg:ml-72 pt-24 px-6 pb-12 min-h-screen">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Welcome Section */}
          <WelcomeSection />

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Daily Progress & Stats */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProgressCard
                  title="Mục tiêu hàng ngày"
                  percentage={80}
                  description="Bạn chỉ còn 2 bài tập nữa để hoàn thành mục tiêu!"
                />
                <StreakCard days={15} />
              </div>

              {/* Recommended Lessons */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-black font-headline text-on-surface">Bài học đề xuất</h2>
                  <button className="text-[#EA2D71] font-bold text-sm hover:underline font-headline">
                    Xem tất cả
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {lessonCards.map((lesson) => (
                    <LessonCard key={lesson.title} {...lesson} />
                  ))}
                </div>
              </div>
            </div>

            {/* Side Column: Quick Actions & Vocabulary */}
            <div className="space-y-8">
              <QuickActionsSection />
              <VocabularySection />
            </div>
          </div>

          {/* Achievement Banner */}
          <AchievementBanner />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNavBar />
    </div>
  );
};
