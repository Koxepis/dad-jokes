/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'neo-bg': 'rgb(var(--neo-bg) / <alpha-value>)',
        'neo-surface': 'rgb(var(--neo-surface) / <alpha-value>)',
        'neo-text': 'rgb(var(--neo-text) / <alpha-value>)',
        'neo-muted': 'rgb(var(--neo-muted) / <alpha-value>)',
        'neo-border': 'rgb(var(--neo-border) / <alpha-value>)',
        'neo-accent': 'rgb(var(--neo-accent) / <alpha-value>)',
        'neo-accent-2': 'rgb(var(--neo-accent-2) / <alpha-value>)',
        'neo-accent-text': 'rgb(var(--neo-accent-text) / <alpha-value>)',
      },
      boxShadow: {
        'brutal-sm': '2px 2px 0px rgb(var(--neo-shadow))',
        'brutal': '4px 4px 0px rgb(var(--neo-shadow))',
        'brutal-lg': '6px 6px 0px rgb(var(--neo-shadow))',
        'brutal-xl': '8px 8px 0px rgb(var(--neo-shadow))',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
        '5': '5px',
      },
      fontFamily: {
        'sans': ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        'bold': '600',
        'extrabold': '700',
        'black': '800',
      },
      transitionTimingFunction: {
        'punchy': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      rotate: {
        '1': '1deg',
        '-1': '-1deg',
      }
    },
  },
  plugins: [],
}
