/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medha: {
          orange: '#F47721',
          'orange-hover': '#e06512',
          blue: '#087FAF',
          'blue-hover': '#076f99',
          darkblue: '#174B91',
          navy: '#0B1D35',
          'navy-light': '#122644',
          light: '#F5F8FA',
          text: '#17243A',
          muted: '#667085',
          border: '#E4E7EC'
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif'
        ]
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(11, 29, 53, 0.06)',
        'premium': '0 10px 30px -4px rgba(11, 29, 53, 0.1)',
        'floating': '0 12px 35px -5px rgba(11, 29, 53, 0.15)'
      }
    },
  },
  plugins: [],
};

