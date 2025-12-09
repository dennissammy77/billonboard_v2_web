import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: {
          DEFAULT: '#E5E7EB',
        },
        background: {
          DEFAULT: '#F9FAFB',
        },
        foreground: {
          DEFAULT: '#111827',
        },
        // Brand colors from old frontend
        primary: {
          DEFAULT: '#3874FF',
          50: '#EBF2FF',
          100: '#D6E4FF',
          200: '#ADC9FF',
          300: '#85AEFF',
          400: '#5C93FF',
          500: '#3874FF',
          600: '#0052FF',
          700: '#0042CC',
          800: '#003199',
          900: '#002166',
        },
        secondary: {
          DEFAULT: '#05232e',
          light: '#0a3a4d',
          dark: '#021419',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
};

export default config;
