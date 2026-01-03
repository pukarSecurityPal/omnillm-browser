/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Node colors from PRD
        prompt: '#3B82F6', // Blue
        memory: '#8B5CF6', // Purple
        instruction: '#10B981', // Green
        context: '#F59E0B', // Orange
        // Token budget colors
        'budget-safe': '#10B981',
        'budget-warning': '#F59E0B',
        'budget-danger': '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
