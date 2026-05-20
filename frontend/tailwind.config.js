export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'dark-bg': '#0F1117',
        'dark-card': '#1A1D27',
        'dark-border': '#30363D',
        'accent': '#6366F1',
        'accent-light': '#818CF8',
        primary: '#6366F1',
        secondary: '#10B981',
        danger: '#EF4444',
        warning: '#F59E0B',
        success: '#10B981',
        info: '#06B6D4',
      },
      backgroundColor: {
        dark: '#0F1117',
        'dark-lighter': '#161B22',
        'dark-card': '#1A1D27',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'slide-down': 'slide-down 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'slide-down': {
          from: { transform: 'translateY(-100%)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(99, 102, 241, 0.3)',
        'glow-lg': '0 0 40px rgba(99, 102, 241, 0.4)',
      },
      borderRadius: {
        xl: '12px',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.glass': {
          'background': 'rgba(255, 255, 255, 0.8)',
          'backdrop-filter': 'blur(12px)',
          'border': '1px solid rgba(0, 0, 0, 0.1)',
        },
        '.dark .glass': {
          'background': 'rgba(15, 17, 23, 0.7)',
          'border': '1px solid rgba(48, 54, 61, 0.5)',
        },
        '.glass-dark': {
          'background': 'rgba(255, 255, 255, 0.9)',
          'backdrop-filter': 'blur(12px)',
          'border': '1px solid rgba(0, 0, 0, 0.1)',
        },
        '.dark .glass-dark': {
          'background': 'rgba(15, 17, 23, 0.7)',
          'border': '1px solid rgba(48, 54, 61, 0.5)',
        },
        '.glass-hover': {
          '@apply transition-all duration-200 hover:border-accent hover:shadow-glow': {},
        },
      })
    }
  ],
}