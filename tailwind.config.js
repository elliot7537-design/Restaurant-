/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#F6F1E7',
          sand: '#EEE6D5',
          maroon: '#8B2A22',
          red: '#C0392B',
          ink: '#1C1A17',
          muted: '#6B655C',
          dark: '#241F1C',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(28, 26, 23, 0.25)',
      },
    },
  },
  plugins: [],
};
