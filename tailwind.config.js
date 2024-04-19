/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      transitionProperty: {
        'max-height': 'max-height',
      },
      colors: {
        "blue": "#8C48EC",
        "purple": "#05CD99",
        "danger": "#EE5D50",
        "dark": "#1E2B3B",
        "orange": "#F55425",
        "secondary": "#A3AED0",
        "success": "#42BD53"
      },
      fontSize: {
        xs: '13px',
      },
      // fontFamily: {
      //   lora: ['Lora'],
      // },
    },
  },
  plugins: [
    require('tailwindcss-debug-screens'),
    require('@tailwindcss/forms'),
    require('tailwind-scrollbar'),
  ],
};
