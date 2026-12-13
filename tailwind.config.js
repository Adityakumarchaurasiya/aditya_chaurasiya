/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FFFFFF',
        surface: '#FAF8F5',
        ink: '#111827',
        muted: '#6B7280',
        accent: '#EA580C',
        'accent-dark': '#C2410C',
        'accent-soft': '#FFF7ED',
        border: '#E5E7EB',
        success: '#16A34A',
      },
      fontFamily: {
        sans: ['Cabin', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
