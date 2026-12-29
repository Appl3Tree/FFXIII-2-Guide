/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      opacity: {
        8: '0.08',
        12: '0.12',
        14: '0.14',
        16: '0.16',
        18: '0.18',
        22: '0.22',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        era: ['var(--font-mono)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      colors: {
        crux: {
          950: '#070614',
          900: '#0f0c24',
          800: '#151133',
          700: '#261e52',
        },
      },
    },
  },
  plugins: [],
};
