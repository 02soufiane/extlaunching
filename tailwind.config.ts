import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        accent: '#f26522',
        soft: '#fff7f3',
        line: '#f1e6e0'
      },
      fontFamily: {
        sans: ['DM Sans', 'Arial', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px rgba(18, 18, 18, 0.06)'
      }
    }
  },
  plugins: []
};

export default config;
