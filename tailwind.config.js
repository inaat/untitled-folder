/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ink': {
          'gray-4': 'rgb(199 199 199)',
          'gray-6': 'rgb(124 124 124)', 
          'gray-8': 'rgb(56 56 56)',
          'gray-9': 'rgb(23 23 23)',
          'blue-2': 'rgb(115 187 246)',
        },
        'surface': {
          'white': 'rgb(255 255 255)',
          'gray-1': 'rgb(248 248 248)',
          'gray-2': 'rgb(243 243 243)',
          'blue-1': 'rgb(230 244 255)',
        },
        'outline': {
          'gray-1': 'rgb(237 237 237)',
          'gray-3': 'rgb(226 226 226)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}