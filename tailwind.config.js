/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'card-bg': '#1F2937',
        'hover-bg': '#374151',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};