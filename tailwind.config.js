/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#070a24',
          900: '#0b1035',
          800: '#141a4d',
          700: '#1e2666',
        },
        brand: {
          50: '#eef4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b4fd',
          400: '#6090fa',
          500: '#3b6ef6',
          600: '#2551eb',
          700: '#1d3fd8',
          800: '#1e35af',
          900: '#1e318a',
        },
        violet2: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(ellipse 80% 60% at 20% 0%, rgba(124,58,237,0.35), transparent), radial-gradient(ellipse 70% 55% at 90% 20%, rgba(37,99,235,0.35), transparent)',
        'grad-brand': 'linear-gradient(135deg, #2551eb 0%, #7c3aed 100%)',
        'grad-brand-soft': 'linear-gradient(135deg, #dbe6fe 0%, #ede9fe 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 5s ease-in-out infinite',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(11,16,53,0.18)',
        'card-lg': '0 24px 60px -20px rgba(11,16,53,0.28)',
        glow: '0 0 40px -8px rgba(124,58,237,0.5)',
      },
    },
  },
  plugins: [],
};
