/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Cairo"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#3F5A45',
          dark: '#344A39',
          light: '#EEF3F0',
        },
      },
    },
  },
  plugins: [],
}
