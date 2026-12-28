/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F172A',
        brand: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          soft: '#EFF6FF',
        },
        surface: '#F8FAFC',
        muted: '#94A3B8',
        'body-slate': '#475569',
        line: '#E5E7EB',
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
