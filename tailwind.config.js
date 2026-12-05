/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0A0A0A',
        'bg-secondary': '#111111',
        'bg-card': '#161616',
        'surface': '#1C1C1C',
        'text-primary': '#F5F5F0',
        'text-secondary': '#A3A3AB',
        'accent': '#FFFFFF',
        'accent-hover': '#D9D9D9',
        'accent-light': '#FFFFFF',
        'sage': '#8FAE94',
        'amber': '#D4A853',
        'coral': '#C75B5B',
        'border': '#2A2A2A',
        'glass-border': 'rgba(255, 255, 255, 0.14)',
        'glass-bg': 'rgba(255, 255, 255, 0.04)',
      },
      fontFamily: {
        'sans': ['Work Sans', 'sans-serif'],
        'heading': ['Outfit', 'sans-serif'],
        'display': ['Anton', 'sans-serif'],
      },
      backdropBlur: {
        'xl': '16px',
      },
      borderRadius: {
        '2xl': '1rem',
      },
      boxShadow: {
        'accent-glow': '0 0 12px 2px rgba(255, 255, 255, 0.25)',
      },
    },
  },
  plugins: [],
}
