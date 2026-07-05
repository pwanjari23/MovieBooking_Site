/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cinemaRed: '#e11d48',
        cinemaBg: '#09090b',
        cinemaCard: '#18181b',
        cinemaText: '#f4f4f5',
        cinemaGold: '#fbbf24',
      }
    },
  },
  plugins: [],
}
