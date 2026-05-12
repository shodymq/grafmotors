import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e50914',
        'primary-dark': '#b0070f',
        'primary-glow': '#ff1f2d',
        dark: '#050505',
        'dark-2': '#080808',
        'dark-3': '#0d0d0d',
        'dark-card': 'rgba(255,255,255,0.04)',
        'border-glass': 'rgba(255,255,255,0.08)',
        'text-main': '#f5f7fa',
        'text-secondary': '#9ca3af',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(229,9,20,0.15), transparent)',
        'red-glow': 'radial-gradient(circle, rgba(229,9,20,0.3) 0%, transparent 70%)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-up-1': 'fadeInUp 0.8s ease-out 0.15s forwards',
        'fade-in-up-2': 'fadeInUp 0.8s ease-out 0.3s forwards',
        'fade-in-up-3': 'fadeInUp 0.8s ease-out 0.45s forwards',
        'fade-in-up-4': 'fadeInUp 0.8s ease-out 0.6s forwards',
        'slide-right': 'slideRight 1s ease-out 0.2s forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        shimmer: 'shimmer 0.7s ease-out forwards',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(25px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 15px rgba(229,9,20,0.4), 0 0 30px rgba(229,9,20,0.15)',
          },
          '50%': {
            boxShadow: '0 0 30px rgba(229,9,20,0.8), 0 0 60px rgba(229,9,20,0.35), 0 0 90px rgba(229,9,20,0.15)',
          },
        },
        shimmer: {
          '0%': { left: '-100%' },
          '100%': { left: '150%' },
        },
      },
      boxShadow: {
        'neon-red': '0 0 20px rgba(229,9,20,0.5), 0 0 40px rgba(229,9,20,0.2)',
        'neon-red-lg': '0 0 30px rgba(229,9,20,0.7), 0 0 60px rgba(229,9,20,0.35)',
        glass: '0 8px 32px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
};

export default config;
