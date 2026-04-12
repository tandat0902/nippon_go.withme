import React from 'react';

export const LandingFooter: React.FC = () => {
  return (
    <footer className="w-full mt-10 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-270 mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left Section: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="font-bold text-[#EA2D71] text-xl font-headline">nippongo!</div>
          <p className="font-label text-sm text-neutral-500 dark:text-neutral-400">
            © 2026 Nippongo! Học tiếng Nhật chưa bao giờ là khó.
          </p>
        </div>

        {/* Right Section: Links & Language Selector */}
        <div className="flex flex-wrap justify-center gap-8 font-label text-sm">
          <a
            className="text-neutral-500 dark:text-neutral-400 hover:text-[#EA2D71] transition-all underline decoration-2 underline-offset-4"
            href="#"
          >
            Quyền riêng tư
          </a>
          <a
            className="text-neutral-500 dark:text-neutral-400 hover:text-[#EA2D71] transition-all underline decoration-2 underline-offset-4"
            href="#"
          >
            Điều khoản
          </a>
          <a
            className="text-neutral-500 dark:text-neutral-400 hover:text-[#EA2D71] transition-all underline decoration-2 underline-offset-4"
            href="#"
          >
            Liên hệ
          </a>
        </div>
      </div>
    </footer>
  );
};
