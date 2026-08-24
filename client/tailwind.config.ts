/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      keyframes: {
        'auto-scroll': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(-100%)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        'auto-scroll': 'auto-scroll 20s linear infinite',
        'marquee': 'marquee 5s linear infinite',
      },
    },
  },
  plugins: [
    
  ],
};
