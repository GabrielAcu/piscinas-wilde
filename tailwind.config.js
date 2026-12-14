/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B2447',
          deep: '#071730',
          royal: '#154380',
          ocean: '#0284C7',
          aqua: '#22B8E6',
          ice: '#E0F4FC',
          sand: '#F8FAFC',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'water': '0 20px 50px -15px rgba(11, 36, 71, 0.18)',
        'glow-aqua': '0 10px 35px -5px rgba(34, 184, 230, 0.45)',
      },
    },
  },
  plugins: [],
};
