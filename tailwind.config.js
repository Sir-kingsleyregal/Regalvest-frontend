/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./views/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      transitionProperty: {
        'max-height': 'max-height',
      },
      colors: {
        "primary": "#8C48EC",
        "success": "#42BD53",
        "blue": "#202046",
        "danger": "#EE5D50",
        "dark": "#344054",
        "orange": "#F55425",
        "secondary": "#667085",
        "grayColor": "#F5F8FA",
        'textColor': '#5E5F6E'
      },
      fontSize: {
        xs: '13px',
      },
      fontFamily: {
        Llfga: ['Lufga'],
      },
      boxShadow: {
				select: '0px 2px 30.4px -5.5px #00000014'
			},
    },
  },
  plugins: [
    require('tailwindcss-debug-screens'),
    require('@tailwindcss/forms'),
    require('tailwind-scrollbar'),
  ],
};
