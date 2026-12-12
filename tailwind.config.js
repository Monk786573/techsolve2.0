/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stage: '#050505',
        ink: '#fafafa',
        muted: '#a7a6a6',
        navgray: '#b6b5b5',
        strip: '#8b8a8a',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mark: ['IpsumMark', 'Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
