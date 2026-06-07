/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050816',
        primary: '#00E5FF',
        secondary: '#8B5CF6',
        accent: '#22C55E',
        warning: '#FACC15',
        card: 'rgba(255, 255, 255, 0.08)',
        border: 'rgba(255, 255, 255, 0.16)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url('/src/assets/hero-bg.svg')",
      },
      boxShadow: {
        'glow': '0 0 15px rgba(0, 229, 255, 0.3)',
        'glow-purple': '0 0 15px rgba(139, 92, 246, 0.3)',
      }
    },
  },
  plugins: [],
}
