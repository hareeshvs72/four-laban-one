/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1D72B8',
          'blue-dark': '#155A93',
          'blue-light': '#EBF4FB',
          bg: '#FFFFFF',
          surface: '#F8FAFC',
          ink: '#0F172A',
          muted: '#475569',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(15, 23, 42, 0.08)',
        card: '0 14px 40px -16px rgba(15, 23, 42, 0.1)',
        pill: '0 6px 20px -8px rgba(29, 114, 184, 0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
