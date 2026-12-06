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
          'orange-hover': '#E06512',
          amber: '#FFB800',
          blue: '#087FAF',
          'blue-hover': '#076F99',
          darkblue: '#174B91',
          navy: '#0B1D35',
          'navy-light': '#122644',
          ink: '#14171D',
          light: '#F5F8FA',
          surface: '#F3F4F6',
          text: '#17243A',
          muted: '#667085',
          border: '#E4E7EC'
        }
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif'
        ],
        display: [
          'Plus Jakarta Sans',
          'Inter',
          'system-ui',
          'sans-serif'
        ]
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(11, 29, 53, 0.06)',
        'premium': '0 10px 30px -4px rgba(11, 29, 53, 0.1)',
        'floating': '0 16px 40px -8px rgba(11, 29, 53, 0.16)'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        marquee: 'marquee 20s linear infinite',
        fadeInUp: 'fadeInUp 0.55s ease-out both',
      }
    },
  },
  plugins: [],
};
