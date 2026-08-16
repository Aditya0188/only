/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAFAF9',
        card: '#FFFFFF',
        textPrimary: '#1F2937',
        textSecondary: '#64748B',
        accent: '#7895B2',
        accentHover: '#627E9B',
        softAccent: '#EEF2F6',
        border: '#E5E7EB'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      borderRadius: {
        card: '16px',
        btn: '10px'
      }
    },
  },
  plugins: [],
}
