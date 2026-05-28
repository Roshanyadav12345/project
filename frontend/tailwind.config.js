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
          DEFAULT: '#1E3A5F', // Deep navy
          dark: '#162d4a',
        },
        secondary: {
          DEFAULT: '#E85D26', // Nepali orange
          dark: '#c94d1e',
        },
        accent: {
          DEFAULT: '#27AE60', // Verified green
          dark: '#1f8c4d',
        },
        warning: '#F39C12',
        error: '#E74C3C',
        background: '#F8F9FA',
        darkText: '#212529',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
