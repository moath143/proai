/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#fb923c', // orange-400
          DEFAULT: '#f97316', // orange-500
          dark: '#c2410c', // orange-700
        },
        dark: {
          bg: '#18181b', // zinc-950
          card: '#27272a', // zinc-800
        }
      }
    },
  },
  plugins: [],
}

