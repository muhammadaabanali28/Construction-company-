import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B1220',
        navyLight: '#131E33',
        gold: '#F59E0B',
        goldHover: '#D97706',
        warmWhite: '#FAF9F6',
      },
      fontFamily: {
        heading: ['var(--font-archivo)', 'sans-serif'],
        sans: ['var(--font-source-sans)', 'sans-serif'],
        urdu: ['var(--font-noto-urdu)', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
