/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#080C14',
        'dark-card': '#111827',
        'accent': {
          DEFAULT: '#00FFFF',
          'glow': 'rgba(0, 255, 255, 0.3)',
          'light': '#E0FFFF',
          'dark': '#00CED1',
        },
      },
    },
  },
  plugins: [],
}