/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          50: '#f2f1ff',
          100: '#e6e4ff',
          200: '#cfccff',
          300: '#aca5ff',
          400: '#8b7dff',
          500: '#6f5bf5',
          600: '#5d3fe8',
          700: '#4d30c9',
          800: '#3f29a3',
          900: '#352682'
        },
        surface: {
          DEFAULT: '#ffffff',
          soft: '#f7f7fb',
          dark: '#0d0e14',
          darksoft: '#15161f'
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 27, 84, 0.08)',
        card: '0 2px 10px rgba(20, 20, 43, 0.06)',
        glow: '0 0 0 1px rgba(111,91,245,0.15), 0 8px 24px rgba(111,91,245,0.25)'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      backdropBlur: {
        xs: '2px'
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(6px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 }
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 }
        }
      },
      animation: {
        floatUp: 'floatUp 0.4s ease-out',
        pulseSoft: 'pulseSoft 2s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
