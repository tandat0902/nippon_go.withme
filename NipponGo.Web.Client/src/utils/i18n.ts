export type Language = 'VN' | 'JP' | 'EN';

export const translations = {
  VN: {
    languageSelection: {
      title: 'Chọn ngôn ngữ của bạn',
      description: 'Vui lòng chọn ngôn ngữ bạn muốn sử dụng để tiếp tục học tiếng Nhật.',
      greetings: { VN: 'Xin chào!', JP: 'こんにちは!', EN: 'Hello!' },
    },
    landingPage: {
      navBar: { languageLabel: 'NGÔN NGỮ HIỂN THỊ:' },
      hero: {
        title: 'Học tiếng Nhật miễn phí, vui nhộn và hiệu quả!',
        buttonStart: 'BẮT ĐẦU',
        buttonSignIn: 'TÔI ĐÃ CÓ TÀI KHOẢN',
      },
    },
  },
  JP: {
    languageSelection: {
      title: '言語を選択してください',
      description: '日本語を学び続けるために使用する言語を選択してください。',
      greetings: { VN: 'Xin chào!', JP: 'こんにちは!', EN: 'Hello!' },
    },
    landingPage: {
      navBar: { languageLabel: '言語を選択する:' },
      hero: {
        title: '無料で楽しく効果的に日本語を学ぼう!',
        buttonStart: 'スタート',
        buttonSignIn: 'アカウントをお持ちですか',
      },
    },
  },
  EN: {
    languageSelection: {
      title: 'Choose your language',
      description: 'Please select the language you want to use to continue learning Japanese.',
      greetings: { VN: 'Xin chào!', JP: 'こんにちは!', EN: 'Hello!' },
    },
    landingPage: {
      navBar: { languageLabel: 'DISPLAY LANGUAGE:' },
      hero: {
        title: 'Learn Japanese for free, fun and effectively!',
        buttonStart: 'GET STARTED',
        buttonSignIn: 'I ALREADY HAVE AN ACCOUNT',
      },
    },
  },
} as const;

export const getTranslation = (language: Language) => translations[language];
