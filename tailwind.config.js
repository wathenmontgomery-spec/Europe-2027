/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        linen: '#FAF9F6',
        paper: '#FFFFFF',
        stone: {
          hairline: '#E6E3DC',
          soft: '#F2EFE9',
          muted: '#8A877E',
        },
        charcoal: '#1C1F24',
        graphite: '#555B65',
        pine: {
          DEFAULT: '#1E3A2F',
          dark: '#142921',
          tint: '#EFF4F1',
        },
        bordeaux: {
          DEFAULT: '#7F1D1D',
          tint: '#FBF2F2',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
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
      keyframes: {
        subtlePulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.68' },
        },
      },
      animation: {
        'subtle-pulse': 'subtlePulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
