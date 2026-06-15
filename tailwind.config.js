/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        audiowide: ['Audiowide', 'cursive'],
        cairo: ['Cairo', 'sans-serif'],
        changa: ['Changa', 'sans-serif'],
      },
      colors: {
        'brand-cyan': '#0A2A53',
        'card-cyan': '#66F0FF',
      },
    },
  },
  plugins: [],
}
