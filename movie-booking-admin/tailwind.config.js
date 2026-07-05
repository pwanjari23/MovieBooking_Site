/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        adminBg: '#0f172a',
        adminCard: '#1e293b',
        adminAccent: '#3b82f6',
      }
    },
  },
  plugins: [],
}
