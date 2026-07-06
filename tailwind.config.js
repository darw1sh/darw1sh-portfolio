/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          light: '#f6f8fc',
          dark: '#07111f',
        },
        surface: {
          light: 'rgba(255, 255, 255, 0.72)',
          dark: 'rgba(10, 18, 34, 0.72)',
        },
        border: {
          light: 'rgba(148, 163, 184, 0.22)',
          dark: 'rgba(148, 163, 184, 0.18)',
        },
        accent: {
          DEFAULT: '#2563eb',
          purple: '#7c3aed',
          cyan: '#06b6d4',
        },
      },
      boxShadow: {
        glow: '0 20px 80px rgba(37, 99, 235, 0.22)',
        soft: '0 14px 40px rgba(15, 23, 42, 0.08)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.92)', opacity: '0.45' },
          '70%': { transform: 'scale(1.06)', opacity: '0' },
          '100%': { transform: 'scale(1.06)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
        pulseRing: 'pulseRing 2.4s ease-out infinite',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};