import React from 'react';

export const SideNavBar: React.FC = () => {
  const navigationItems = [
    { icon: 'menu_book', label: 'Bài học', active: true },
    { icon: 'edit_note', label: 'Luyện tập', active: false },
    { icon: 'quiz', label: 'Kiểm tra', active: false },
    { icon: 'groups', label: 'Cộng đồng', active: false },
    { icon: 'person', label: 'Hồ sơ', active: false },
  ];

  return (
    <aside className="hidden lg:flex h-screen w-72 fixed left-0 top-0 pt-24 flex-col gap-2 bg-[#f3f3f5] dark:bg-slate-800/50">
      {/* Header */}
      <div className="px-8 mb-6">
        <h2 className="text-lg font-bold text-[#1a1c1d] dark:text-white font-headline">
          Nippon Go!
        </h2>
        <p className="text-sm text-slate-500 font-body">Chào mừng bạn quay lại!</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navigationItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center gap-4 px-4 py-3 mx-4 rounded-xl transition-all duration-200 ${
              item.active
                ? 'bg-white dark:bg-slate-700 text-[#EA2D71] font-medium shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-700/50 hover:text-[#EA2D71]'
            }`}
          >
            <span className="material-symbols-outlined" data-icon={item.icon}>
              {item.icon}
            </span>
            <span className="font-headline">{item.label}</span>
          </a>
        ))}
      </nav>

      {/* Premium Section */}
      <div className="p-6">
        <div className="bg-gradient-to-r from-[#b01e52] to-[#EA2D71] p-4 rounded-2xl text-white shadow-lg">
          <p className="text-xs font-bold uppercase tracking-wider mb-1 font-headline">Nippon Go!</p>
          <p className="text-sm mb-4 font-body">Mở khóa tất cả bài học và không quảng cáo.</p>
          <button className="w-full bg-white text-[#EA2D71] font-bold py-2 rounded-lg text-sm scale-95 active:scale-90 transition-transform hover:bg-slate-50 font-headline">
            Nâng cấp Premium
          </button>
        </div>
      </div>
    </aside>
  );
};
