/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F3E9D4',
        orange: '#C85826',
        pink: '#DDBACB',
        green: '#036147',
        earthy: '#CDC0A2',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        handwritten: ['var(--font-handwritten)', 'cursive'],
        condensed: ['Impact', 'Arial Black', 'sans-serif-condensed'],
      },
    },
  },
  plugins: [],
}
