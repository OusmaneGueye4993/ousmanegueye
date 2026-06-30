/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0b0f19",
        cardBg: "#131c2e",
        accentCyan: "#06b6d4",
        accentGreen: "#10b981",
        // ✅ Couleurs pour le mode clair
        lightBg: "#f8fafc",
        lightCard: "#ffffff",
      }
    },
  },
  plugins: [],
}
