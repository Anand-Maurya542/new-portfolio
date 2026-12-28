/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        paper: '#FFFFFF',
        ink: '#111111',
        muted: '#4B4B4B',
        lilac: '#C4A8FF',
        'lilac-soft': '#D8C7FF',
        'lilac-bar': '#CBB8FF',
        lime: '#E9F59B',
        pink: '#F49BE4',
        mint: '#B8F2B6',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'brutal-sm': '3px 3px 0px #111111',
        brutal: '4px 4px 0px #111111',
        'brutal-lg': '6px 6px 0px #111111',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
}
