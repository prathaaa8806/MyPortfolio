/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Unified Design System Tokens (Roles per DESIGN.md)
        brand: {
          bg: '#F5F2ED',
          'bg-secondary': '#ECE7E0',
          surface: '#FFFFFF',
          'surface-elevated': '#ECE7E0',
          text: '#201B1C',
          'text-secondary': '#6E6665',
          'text-muted': '#8E8685',
          primary: '#C92336',
          crimson: '#7E1C2A',
          accent: '#D8C7AD',
          border: '#DED6CE',
          'dark-bg': '#0B0B0E',
          'dark-bg-secondary': '#16161B',
          'dark-surface': '#1E1E24',
          'dark-surface-elevated': '#26262E',
          'dark-text': '#F8F8F8',
          'dark-text-secondary': '#A0A0A8',
          'dark-text-muted': '#737380',
          'dark-primary': '#D72638',
          'dark-crimson': '#8B1E2D',
          'dark-accent': '#E8DCC6',
          'dark-border': '#2A2A34',
          'dark-border-hover': '#383846',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Kanit', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'brand-sm': '0 2px 8px -1px rgba(32, 27, 28, 0.05), 0 1px 4px -1px rgba(201, 35, 54, 0.08)',
        'brand-md': '0 8px 24px -4px rgba(32, 27, 28, 0.06), 0 4px 12px -2px rgba(201, 35, 54, 0.1)',
        'brand-lg': '0 16px 36px -6px rgba(32, 27, 28, 0.08), 0 8px 18px -4px rgba(201, 35, 54, 0.14)',
        'glow-primary': '0 8px 28px -4px rgba(201, 35, 54, 0.35)',
        'glow-crimson': '0 8px 28px -4px rgba(139, 30, 45, 0.35)',
        'glow-accent': '0 8px 28px -4px rgba(216, 199, 173, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        'float-reverse': 'floatRev 6s ease-in-out infinite',
        'spin-slow': 'spin 22s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(8px)' },
        }
      }
    },
  },
  plugins: [],
}
