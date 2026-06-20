/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2D6A4F',
          light: '#40916C',
          dark: '#1B4332',
          50: '#D8F3DC',
          100: '#B7E4C7',
          200: '#95D5B2',
          300: '#74C69D',
          400: '#52B788',
          500: '#40916C',
          600: '#2D6A4F',
          700: '#1B4332',
        },
        secondary: {
          DEFAULT: '#F4A261',
          light: '#F9C784',
          dark: '#E76F51',
          50: '#FFF3E6',
          100: '#FFE0C0',
          200: '#FFCC99',
          300: '#FFB673',
          400: '#F4A261',
          500: '#E76F51',
          600: '#D55C3A',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          card: '#16213E',
          lighter: '#0F3460',
        },
        background: '#F8F9FA',
        success: '#52B788',
        textPrimary: '#2D3436',
        textSecondary: '#636e72',
        border: '#E9ECEF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.12)',
        primary: '0 4px 14px rgba(45, 106, 79, 0.3)',
        secondary: '0 4px 14px rgba(244, 162, 97, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-right': 'slideRight 0.3s ease-out',
        'bounce-soft': 'bounceSoft 0.5s ease-in-out',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #2D6A4F 0%, #40916C 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #F4A261 0%, #E76F51 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
        'gradient-hero': 'linear-gradient(135deg, #1A1A2E 0%, #2D6A4F 60%, #40916C 100%)',
      },
    },
  },
  plugins: [],
}
