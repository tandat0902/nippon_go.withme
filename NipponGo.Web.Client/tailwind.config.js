/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surface Colors
        'surface-container-low': '#f3f3f5',
        'surface-container-lowest': '#ffffff',
        'surface-container': '#edeef0',
        'surface-container-high': '#e8e8ea',
        'surface-container-highest': '#e2e2e4',
        'surface': '#f9f9fb',
        'surface-bright': '#f9f9fb',
        'surface-dim': '#d9dadc',
        'surface-variant': '#e2e2e4',

        // Primary Colors
        'primary': '#b70051',
        'primary-container': '#de2168',
        'primary-fixed': '#ffd9df',
        'primary-fixed-dim': '#ffb1c1',

        // Secondary Colors
        'secondary': '#a23857',
        'secondary-container': '#ff81a0',
        'secondary-fixed': '#ffd9df',
        'secondary-fixed-dim': '#ffb1c1',

        // Tertiary Colors
        'tertiary': '#006b27',
        'tertiary-container': '#008734',
        'tertiary-fixed': '#85fb93',
        'tertiary-fixed-dim': '#69de7a',

        // Error Colors
        'error': '#ba1a1a',
        'error-container': '#ffdad6',

        // On Colors (Text)
        'on-surface': '#1a1c1d',
        'on-surface-variant': '#5a4045',
        'on-primary': '#ffffff',
        'on-primary-container': '#fffbff',
        'on-primary-fixed': '#3f0017',
        'on-primary-fixed-variant': '#90003e',
        'on-secondary': '#ffffff',
        'on-secondary-container': '#771537',
        'on-secondary-fixed': '#3f0017',
        'on-secondary-fixed-variant': '#832040',
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#f7fff2',
        'on-tertiary-fixed': '#002107',
        'on-tertiary-fixed-variant': '#00531d',
        'on-error': '#ffffff',
        'on-error-container': '#93000a',
        'on-background': '#1a1c1d',

        // Inverse Colors
        'inverse-surface': '#2f3132',
        'inverse-on-surface': '#f0f0f2',
        'inverse-primary': '#ffb1c1',

        // Outline Colors
        'outline': '#8e6f75',
        'outline-variant': '#e2bdc3',

        // Surface Tint
        'surface-tint': '#bb0053',
      },
      fontFamily: {
        headline: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['Be Vietnam Pro', 'system-ui', 'sans-serif'],
        label: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}