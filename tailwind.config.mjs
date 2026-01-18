/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Coffee shop brand colors - easy to customize
        brand: {
          50: '#fdf8f3',
          100: '#f9ede0',
          200: '#f2d9bd',
          300: '#e9be91',
          400: '#de9b5e',
          500: '#d4803d',
          600: '#c66a32',
          700: '#a4532b',
          800: '#844429',
          900: '#6b3a24',
          950: '#3a1c11',
        },
        cream: '#fdf8f3',
        espresso: '#2c1810',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
