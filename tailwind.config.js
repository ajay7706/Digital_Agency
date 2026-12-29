/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14243A',
          dark: '#0E1A2B',
          light: '#1E3452',
        },
        brand: {
          DEFAULT: '#2463A6',
          hover: '#1C518B',
          soft: '#EAF2FA',
        },
        ink: '#202B38',
        surface: '#F4F6F8',
        muted: '#64748B',
        'body-slate': '#4B5B6B',
        line: '#E2E8F0',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '1rem',
      },
      maxWidth: {
        container: '80rem',
      },
    },
  },
  plugins: [],
};
