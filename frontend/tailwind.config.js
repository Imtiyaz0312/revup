/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#017851',
        'label-green': '#36B37E',
        'cta-grey': '#3C3C3C',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
        opensans: ['"Open Sans"', 'sans-serif'],
        fanwood: ['"Fanwood Text"', 'serif'],
      },
    },
  },
  plugins: [],
}
