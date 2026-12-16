import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        concrete: {
          50: '#f5f5f4',
          100: '#ebebea',
          200: '#d6d3d1',
          300: '#b8b4af',
          400: '#9e9890',
          500: '#857e76',
          600: '#6e6860',
          700: '#5a5550',
          800: '#3a3836',
          900: '#1c1b1a',
        },
        charcoal: {
          DEFAULT: '#1a1a1a',
          light: '#2d2d2d',
        },
        'accent-blue': {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
        },
        'accent-red': {
          DEFAULT: '#dc2626',
          dark: '#b91c1c',
        },
      },
    },
  },
  plugins: [],
};
export default config;
