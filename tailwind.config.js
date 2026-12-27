module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink: '#10231f', brand: { 50: '#ecf8f5', 100: '#cfeee7', 500: '#12907f', 600: '#0f766e', 700: '#0b5f59', 900: '#073b38' }, sand: '#f7f3ea', accent: '#e8a317' },
    fontFamily: { display: ['var(--font-display)', 'serif'], sans: ['var(--font-body)', 'system-ui', 'sans-serif'] },
    boxShadow: { card: '0 2px 14px rgba(16,35,31,.08)' },
  } },
  plugins: [],
};
