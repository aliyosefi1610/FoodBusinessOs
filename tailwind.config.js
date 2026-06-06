/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./apps/**/*.{html,ts}', './libs/**/*.{html,ts}'],
  theme: {
    screens: {
      mobile: '0px',
      tablet: '768px',
      desktop: '1024px',
      wide: '1440px',
    },
    extend: {
      colors: {
        fb: {
          primary: 'var(--fb-primary)',
          surface: 'var(--fb-surface)',
          surface2: 'var(--fb-surface-2)',
          background: 'var(--fb-background)',
          text: 'var(--fb-text)',
          muted: 'var(--fb-text-muted)',
          border: 'var(--fb-border)',
        },
      },
    },
  },
  plugins: [],
};

