/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
theme: {
  extend: {
    colors: {
      matcha: {
        DEFAULT: '#8FB380',
        dark: '#6f8f62',
        light: '#a8c69f',
      },
      darkBg: '#111111',
      cardBg: '#1a1a1a',
    },
    boxShadow: {
      'matcha-glow': '0 0 20px rgba(143, 179, 128, 0.4)',
    },
  },
},
  },