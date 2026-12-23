// Modern Premium Design System
export const designSystem = {
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
    },
    luxury: {
      gold: '#D4AF37',
      darkGold: '#B8960F',
      navy: '#1a1f36',
      charcoal: '#2d3748',
      platinum: '#E5E4E2',
      pearl: '#F8F6F0',
    },
    gradient: {
      premium: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      gold: 'linear-gradient(135deg, #D4AF37 0%, #B8960F 100%)',
      ocean: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
      sunset: 'linear-gradient(135deg, #f59e0b 0%, #dc2626 100%)',
      forest: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    }
  },
  typography: {
    fontFamily: {
      sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      serif: "'Playfair Display', Georgia, serif",
      mono: "'JetBrains Mono', 'Fira Code', monospace",
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
    }
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    premium: '0 20px 60px rgba(0, 0, 0, 0.15)',
    glow: '0 0 20px rgba(212, 175, 55, 0.3)',
  },
  animations: {
    fadeIn: 'fadeIn 0.3s ease-in',
    slideUp: 'slideUp 0.4s ease-out',
    scaleIn: 'scaleIn 0.3s ease-out',
  }
};

export const premiumStyles = {
  card: 'bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700',
  button: {
    primary: 'px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200',
    secondary: 'px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-xl font-semibold border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-200',
    gold: 'px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200',
  },
  input: 'w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200',
  badge: {
    success: 'px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-semibold',
    warning: 'px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs font-semibold',
    error: 'px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-semibold',
    info: 'px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold',
  }
};
