/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'love-pink': '#ff6b9d',
        'love-purple': '#c44569',
        'love-gold': '#f8b500'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}