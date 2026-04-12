import React from 'react';

export const WelcomeSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-surface-container-lowest rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      <div className="z-10 text-center md:text-left space-y-4 flex-1">
        <h1 className="text-4xl md:text-5xl font-black text-on-surface font-headline tracking-tight">
          Chào mừng bạn quay lại!
        </h1>
        <p className="text-lg text-[#6a0027] text-on-surface-variant max-w-md font-medium leading-relaxed font-body">
          Hôm nay là một ngày tuyệt vời để học thêm 10 từ vựng Kanji mới. Bạn đã sẵn sàng chưa?
        </p>
        <button className="bg-linear-to-r from-[#b01e52] to-[#EA2D71] text-white px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 font-headline shadow-[0_10px_20px_-5px_rgba(234,45,113,0.3)] hover:shadow-[0_15px_25px_-5px_rgba(234,45,113,0.4)] hover:scale-[1.02] active:scale-[0.98]">
          Học ngay thôi
        </button>
      </div>

      {/* Mascot Illustration */}
      <div className="mt-8 md:mt-0 relative">
        <div className="absolute inset-0 bg-primary-fixed blur-3xl opacity-30 rounded-full"></div>
        <img
          alt="Kitsune Mascot Illustration"
          className="w-64 h-64 relative z-10 drop-shadow-2xl"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Hc__aB5WYKH4BJF4cKNyKGhnnu9CaNyxp91u7uqn5hyqXEK5MTQ6sFR2LSMZPKi45WxejxxKFnqsxINUDdV5xYwEoF1nc2iz0NkYlJm1edgSQqD20pQ77ISdpcHIX2_7Gh9FiTK2FNo1SrS2-XfObviL9kFqSWSfSym20RNXeNmVXq2loSma7rsnHdblJjY0sf5Wm57hXzY15SMBboF1--nt2LG8y_gMNla86eUUIpcS1G2kqNfJ0qEe3AgZDR6FKefh-R-TSCyE"
        />
      </div>
    </section>
  );
};
