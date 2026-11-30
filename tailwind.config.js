export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: { ink: '#06060b', surface: '#0d0d16', electric: '#3b82f6', violet: '#8b5cf6' },
    },
  },
  plugins: [],
}
