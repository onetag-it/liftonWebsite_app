/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0040c1',
        accent: '#d1e0ff',
        text: '#171717',
        background: '#ffffff',
        // Adding your specific gradient shades here
        'grad-start': 'var(--grad-start, #f3f8ff)',
        'grad-via': 'var(--grad-via, #deecff)',
        'grad-end': 'var(--grad-end, #c6cfff)',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};