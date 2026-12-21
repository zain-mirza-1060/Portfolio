/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens from the homepage redesign
        ink: {
          DEFAULT: '#0C1729', // page background
          card: '#111E35', // card surface
          line: '#2A3A57', // card border
          strong: '#2E3D5A', // button / emphasized border
          divider: '#1E2C47', // section dividers
          dash: '#51648A', // diagram connectors
        },
        fg: {
          DEFAULT: '#F1F5F9', // headings
          soft: '#E2E8F0', // secondary emphasis
          body: '#CBD5E1', // strong body text
          muted: '#A3B1C6', // body text
          dim: '#8A9AB2', // meta text
          faint: '#68788F', // labels
        },
        accent: '#5EEAD4',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'Inter', 'sans-serif'],
      },
      keyframes: {
        dashmove: { to: { strokeDashoffset: '-20' } },
        pulseRing: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(94,234,212,0.30)' },
          '50%': { boxShadow: '0 0 0 14px rgba(94,234,212,0)' },
        },
        rise: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        dash: 'dashmove 1.3s linear infinite',
        'pulse-ring': 'pulseRing 2.4s ease-in-out infinite',
        rise: 'rise 0.7s ease-out both',
      },
    },
  },
  plugins: [],
}
