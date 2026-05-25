/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        essonnes: ['Essonnes', 'Georgia', 'serif'],
        parlare: ['Parlare', 'Inter', 'sans-serif'],
      },
      colors: {
        cream: '#FCF9F5',
        'warm-fog': '#DDD6CC',
        coffee: '#5C4033',
        cocoa: '#3B2A23',
        'soldier-green': '#758F67',
        'meadow-mauve': '#A8B19A',
        'berry-good': '#E8C4C3',
        'usu-koubai': '#B97D78',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}