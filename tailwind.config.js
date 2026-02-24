/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'space-dark': '#0a0e1f',
        'space-blue': '#0f172a',
        'neon-blue': '#38bdf8',
        'neon-blue-dark': '#0284c7',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(56, 189, 248, 0.4)',
        'glow-sm': '0 0 12px rgba(56, 189, 248, 0.25)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}