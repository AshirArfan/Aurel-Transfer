/**** Tailwind config per design.md ****/ 
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#000000',
        'brand-charcoal': '#1a1a1a',
        'brand-gray': '#2a2a2a',
        'brand-medium-gray': '#666666',
        'brand-light-gray': '#cccccc',
        'electric-blue': '#0080ff',
        'cyan-blue': '#00bfff',
        'deep-blue': '#0066cc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        'space-xs': '0.5rem',
        'space-sm': '1rem',
        'space-md': '2rem',
        'space-lg': '3rem',
        'space-xl': '4rem',
        'space-2xl': '6rem',
        'space-3xl': '8rem',
      },
      maxWidth: {
        'site': '1400px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        shimmer: 'shimmer 2s infinite',
        glow: 'glow 2s infinite alternate',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0,128,255,0.2)' },
          '100%': { boxShadow: '0 0 30px rgba(0,128,255,0.4)' },
        },
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
        'gradient-blue': 'linear-gradient(135deg, #0080ff 0%, #00bfff 50%, #0066cc 100%)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
