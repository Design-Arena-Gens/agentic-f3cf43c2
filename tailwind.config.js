/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6EE7F9',
          50: '#EBFEFF',
          100: '#D8FDFF',
          200: '#B0FAFF',
          300: '#89F6FF',
          400: '#61F3FF',
          500: '#39EFFF',
          600: '#0FE7FB',
          700: '#0CBAD0',
          800: '#098EA6',
          900: '#06627B',
        },
      },
      backgroundImage: {
        starfield:
          'radial-gradient(ellipse at top, rgba(110,231,249,0.08), transparent 60%), radial-gradient(ellipse at bottom, rgba(99,102,241,0.07), transparent 60%)',
      },
    },
  },
  plugins: [],
};
