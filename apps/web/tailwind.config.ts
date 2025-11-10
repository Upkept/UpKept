import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1B365D',
        trust: '#2C5E4D',
        graySoft: '#E5E5E5',
        text: '#1A1A1A'
      },
      borderRadius: {
        '2xl': '1.25rem'
      },
      keyframes: {
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' }
        }
      },
      animation: {
        'slow-zoom': 'slowZoom 14s ease-in-out infinite'
      }
    }
  },
  plugins: []
} satisfies Config;
