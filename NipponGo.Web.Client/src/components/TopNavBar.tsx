import React from 'react';

export const TopNavBar: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9fb]/80 dark:bg-slate-900/80 backdrop-blur-md shadow-[0_32px_64px_rgba(187,0,83,0.05)]">
      <div className="flex justify-between items-center px-8 h-20 max-w-480 mx-auto">
        {/* Logo & Search */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-4xl font-black text-[#EA2D71] dark:text-[#de2168] font-headline tracking-tighter italic">
              Nippon Go!
            </span>
          </div>
        </div>

        {/* Right Section: Icons & Profile */}
        <div className="flex items-center gap-6">
          <div className="bg-gray-100 dark:bg-zinc-800 hidden md:flex items-center bg-surface-container-low px-4 py-2.5 rounded-full gap-3 border border-transparent transition-all duration-300 focus-within:border-primary/30 focus-within:bg-surface focus-within:shadow-md group">
            <span className="material-symbols-outlined text-outline transition-colors group-focus-within:text-primary">
                search
            </span>
            <input
              className="border-none focus:ring-0 focus:outline-none text-sm w-64 font-body placeholder:text-outline/60 text-on-surface"
              placeholder="Tìm kiếm bài học..."
              type="text"
            />
          </div>
          <div className="flex gap-4">
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
              notifications
            </button>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
              translate
            </button>
          </div>
          <div className="flex items-center gap-3 pl-6 border-l border-outline-variant/30">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold leading-none font-headline">Minh Nguyễn</p>
              <p className="text-xs text-on-surface-variant font-body">Hạng Kim Cương</p>
            </div>
            <img
              alt="User Profile"
              className="w-10 h-10 rounded-full border-2 border-primary-container"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZCEUQgtaiN8iomsQsctbNc1FJEJyCNEMU5VjLuuQ47M6O1lL6pHAqpRRa4c-lhdtZSUbI-sibnatfEZiWSvVjGx9smbekyBdYhDxr0VLl0OtUjOTxb3swkQnPkSHZvGy4DtsvVsbgZS9UnnGlaionq73MT71AwGQke4HGQwJD2lu30GYajquSY9tmHPkvwqbE3JHRp3hUrcdSyvntzcI4CTzwz0HiaksB4bu2F285qnjO3iVcqHaO6AEJzY6h1YEaqP8yJ1rF7l0Q"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
