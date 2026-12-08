/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mist: '#F4F6F8',
        ink: '#111827',
        emerald: {
          york: '#0F5132',
          light: '#E6F2EC',
          dark: '#0A3B24',
        },
        crimson: {
          rail: '#9B1C1C',
          light: '#FDECEC',
          dark: '#7A1515',
        },
        brass: {
          luggage: '#B45309',
          light: '#FEF3E2',
          dark: '#8C3F06',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: [
          '"Plus Jakarta Sans"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 2px 10px rgba(17, 24, 39, 0.05), 0 1px 2px rgba(17, 24, 39, 0.04)',
        elevated: '0 8px 28px rgba(17, 24, 39, 0.10)',
      },
      keyframes: {
        urgentPulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.88', transform: 'scale(1.02)' },
        },
      },
      animation: {
        'urgent-pulse': 'urgentPulse 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
