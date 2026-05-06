/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#EEF5E0',
          100: '#D4E9A8',
          200: '#B9D970',
          300: '#97BC62',
          400: '#6FA03F',
          500: '#3D7A3F',
          600: '#2C5F2D',
          700: '#1F4620',
          800: '#133014',
          900: '#0A1C0B',
        },
        thermal: {
          50:  '#FEF0E7',
          100: '#FCD8BC',
          200: '#F9BA8A',
          300: '#F5A054',
          400: '#EE8530',
          500: '#D96C1E',
          600: '#B55516',
          700: '#8D3F0F',
          800: '#632C09',
          900: '#3D1A05',
        },
        paper: '#F5F2E6',
        cream: '#EDE9D8',
        parchment: '#DDD9CC',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'float': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      backgroundImage: {
        'corrugated': "repeating-linear-gradient(0deg,transparent,transparent 18px,rgba(255,255,255,0.04) 18px,rgba(255,255,255,0.04) 20px),repeating-linear-gradient(90deg,transparent,transparent 18px,rgba(255,255,255,0.04) 18px,rgba(255,255,255,0.04) 20px)",
        'hero-gradient': 'linear-gradient(135deg, #0A1C0B 0%, #2C5F2D 55%, #3D7A3F 100%)',
        'card-gradient': 'linear-gradient(145deg, #EEF5E0 0%, #EDE9D8 100%)',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(44, 95, 45, 0.12)',
        'card-hover': '0 12px 40px rgba(44, 95, 45, 0.20)',
        'orange': '0 8px 24px rgba(217, 108, 30, 0.30)',
      },
    },
  },
  plugins: [],
};
