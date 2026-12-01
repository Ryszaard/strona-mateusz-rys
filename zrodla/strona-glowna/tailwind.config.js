/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Cormorant', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        mblue: '#c9a96e',
        mdark: '#a8874f',
        mred: '#e4002b',
        ink: '#0b0a09',
      },
      backgroundImage: { grad: 'linear-gradient(120deg,#a9854c 0%,#ead6a8 50%,#b8935a 100%)' },
      keyframes: {
        drop: {
          '0%': { transform: 'translateY(-6px)', opacity: 0 },
          '40%': { opacity: 1 },
          '100%': { transform: 'translateY(10px)', opacity: 0 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        drop: 'drop 1.8s cubic-bezier(.6,0,.4,1) infinite',
        shimmer: 'shimmer 4s linear infinite',
      },
    },
  },
  plugins: [],
}
