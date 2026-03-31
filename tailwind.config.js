module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0040c1',
        accent: '#d1e0ff',
        text: '#171717',
        background: '#ffffff',
      },
     fontFamily: {
        // This makes Poppins the default for the whole Lifton site
        sans: ['Poppins', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
