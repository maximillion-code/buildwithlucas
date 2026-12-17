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
        'deep-navy': '#082B59',
        'royal-blue': '#1268B3',
        gold: '#D9A329',
        'gold-light': '#E8B84B',
        'gold-dark': '#B8860B',
        'humanitarian-green': '#27864B',
        'light-background': '#F5F8FC',
        'light-section': '#EEF3F8',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        serif: ['var(--font-serif)'],
        heading: ['var(--font-serif)'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(8, 43, 89, 0.15)',
        lift: '0 20px 40px -10px rgba(8, 43, 89, 0.2)',
        glow: '0 0 30px rgba(217, 163, 41, 0.25)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease forwards',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'slow-spin': 'spin 25s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(217, 163, 41, 0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(217, 163, 41, 0.35)' },
        },
      },
    },
  },
  plugins: [],
};