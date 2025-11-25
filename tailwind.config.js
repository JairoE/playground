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
        'dark-bg': '#1e1e1e',
        'dark-panel': '#252526',
        'dark-border': '#3e3e42',
        'dark-text': '#cccccc',
        'dark-accent': '#007acc',
      },
    },
  },
  plugins: [],
}


