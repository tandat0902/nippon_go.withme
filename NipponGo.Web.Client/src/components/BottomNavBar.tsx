import React from 'react';

export const BottomNavBar: React.FC = () => {
  const navItems = [
    { icon: 'home', label: 'Trang chủ', active: true },
    { icon: 'menu_book', label: 'Học tập', active: false },
    { icon: 'quiz', label: 'Ôn tập', active: false },
    { icon: 'person', label: 'Hồ sơ', active: false },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg border-t border-outline-variant/20 px-4 py-2 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <button
          key={item.label}
          className={`flex flex-col items-center p-2 transition-colors ${
            item.active ? 'text-primary' : 'text-slate-500'
          }`}
        >
          <span className="material-symbols-outlined" style={item.active ? { fontVariationSettings: "'FILL' 1" } : {}}>
            {item.icon}
          </span>
          <span className={`text-[10px] font-headline ${item.active ? 'font-bold' : 'font-medium'}`}>
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};
