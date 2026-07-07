/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf8',
          100: '#d1faee',
          300: '#7ddfd2',
          500: '#15B8A6',
          600: '#0f9488',
          700: '#0f766e',
        },
        lake: {
          50: '#eff9ff',
          300: '#7dd3fc',
          400: '#38BDF8',
          500: '#0ea5e9',
        },
        ink: '#0F172A',
        muted: '#475569',
      },
      boxShadow: {
        soft: '0 16px 42px rgba(15, 23, 42, 0.08)',
        glow: '0 20px 60px rgba(21, 184, 166, 0.18)',
      },
      backgroundImage: {
        'mesh-grid':
          'linear-gradient(rgba(21,184,166,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.12) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
