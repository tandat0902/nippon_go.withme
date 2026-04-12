import React from 'react';

export const AchievementBanner: React.FC = () => {
  return (
    <section className="bg-[#2f3132] text-inverse-on-surface rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
      <div className="absolute -right-8 -top-8 opacity-20 rotate-12 pointer-events-none">
        <span
          className="material-symbols-outlined text-[180px] text-white"
          style={{
            fontVariationSettings: "'FILL' 1",
            fontSize: '200px'
          }}
        >
          military_tech
        </span>
      </div>

      <div className="bg-white/10 p-6 rounded-2xl border border-white/20 shrink-0">
        <span
          className="material-symbols-outlined text-5xl text-white"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          emoji_events
        </span>
      </div>

      <div className="flex-1 text-center md:text-left">
        <h3 className="text-2xl font-black font-headline mb-2 text-white">Thử thách hàng tuần</h3>
        <p className="text-white font-body">
          Hoàn thành 5 bài học Ngữ pháp để nhận được huy hiệu "Bậc thầy Cấu trúc" và 500 Kim cương.
        </p>
      </div>

      <button className="bg-white text-on-surface px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors whitespace-nowrap font-headline">
        Tham gia ngay
      </button>
    </section>
  );
};
