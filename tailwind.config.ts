import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        columbia: {
          50: '#fff5f2',
          100: '#ffe8e1',
          200: '#ffd0c2',
          300: '#ffab94',
          400: '#ff8266',
          500: '#f86447',
          600: '#d6432a',
          700: '#b33520',
          800: '#92301d',
          900: '#772a1c',
        },
      },
    },
  },
  plugins: [],
};

export default config;
