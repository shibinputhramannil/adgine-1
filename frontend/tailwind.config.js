/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: 'var(--blue)',
          cyan: 'var(--cyan)',
          indigo: 'var(--indigo)',
          navy: 'var(--navy)',
          'navy-2': 'var(--navy-2)',
          ink: 'var(--ink)',
          paper: 'var(--paper)',
        },
      },
      fontFamily: {
        display: ['Unbounded', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'var(--grad)',
      },
    },
  },
  plugins: [],
}
