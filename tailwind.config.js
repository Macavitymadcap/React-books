/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7ed',
          100: '#fde8d5',
          200: '#faceaa',
          300: '#f7ad74',
          400: '#f4813c',
          500: '#f16016',
          600: '#e2450c',
          700: '#bb320c',
          800: '#952811',
          900: '#782311',
        },
      },
    },
  },
  plugins: [],
}