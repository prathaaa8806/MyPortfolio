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
        // Professional Dark Theme (Black + Crimson Red + Beige)
        darkTheme: {
          bg: '#0B0B0E',
          secondary: '#16161B',
          surface: '#1E1E24',
          surfaceElevated: '#26262E',
          primary: '#D72638',
          crimson: '#8B1E2D',
          text: '#F8F8F8',
          textSecondary: '#A0A0A8',
          beige: '#E8DCC6',
          border: '#2A2A34',
          borderHover: '#383846',
        },
        // Premium Light Theme (Warm Off-White + Crimson Red + Beige)
        lightTheme: {
          bg: '#F5F2ED',
          secondary: '#ECE7E0',
          surface: '#FFFFFF',
          surfaceElevated: '#ECE7E0',
          primary: '#C92336',
          crimson: '#7E1C2A',
          text: '#201B1C',
          textSecondary: '#6E6665',
          beige: '#D8C7AD',
          border: '#DED6CE',
          borderHover: '#C92336',
        },
        // Design System Base
        pantone: {
          teal: '#C92336', // Primary Red
          brown: '#7E1C2A', // Deep Crimson
          neutral: '#ECE7E0', // Secondary Background
          beige: '#D8C7AD', // Beige Accent
          'deep-teal': '#7E1C2A',
          'dark-forest': '#201B1C',
          'soft-ivory': '#F5F2ED',
          'dark-text': '#201B1C',
          'light-text': '#F5F2ED',
          'muted-grey': '#6E6665',
          'soft-border': '#DED6CE',
          // Dark Mode Variants mapped to New Professional Dark Palette
          'dark-bg': '#0B0B0E',
          'dark-surface': '#16161B',
          'dark-card': '#1E1E24',
          'dark-elevated': '#26262E',
          'dark-border': '#2A2A34',
          'light-teal': '#D72638',
          'terracotta': '#8B1E2D',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Kanit', 'Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'brand-sm': '0 2px 8px -1px rgba(32, 27, 28, 0.05), 0 1px 4px -1px rgba(201, 35, 54, 0.08)',
        'brand-md': '0 8px 24px -4px rgba(32, 27, 28, 0.06), 0 4px 12px -2px rgba(201, 35, 54, 0.1)',
        'brand-lg': '0 16px 36px -6px rgba(32, 27, 28, 0.08), 0 8px 18px -4px rgba(201, 35, 54, 0.14)',
        'pantone-sm': '0 2px 8px -1px rgba(32, 27, 28, 0.05), 0 1px 4px -1px rgba(201, 35, 54, 0.08)',
        'pantone-md': '0 8px 24px -4px rgba(32, 27, 28, 0.06), 0 4px 12px -2px rgba(201, 35, 54, 0.1)',
        'pantone-lg': '0 16px 36px -6px rgba(32, 27, 28, 0.08), 0 8px 18px -4px rgba(201, 35, 54, 0.14)',
        'glow-teal': '0 8px 28px -4px rgba(201, 35, 54, 0.35)',
        'glow-brown': '0 8px 28px -4px rgba(126, 28, 42, 0.35)',
        'glow-beige': '0 8px 28px -4px rgba(216, 199, 173, 0.4)',
        'glow-red': '0 8px 28px -4px rgba(215, 38, 56, 0.35)',
        'glow-crimson': '0 8px 28px -4px rgba(139, 30, 45, 0.35)',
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
