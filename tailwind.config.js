/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1C1C1E",
        accent: "#E8634A",
        "accent-dark": "#D45239",
        "accent-light": "#FDF0EE",
        background: "#FAFAFA",
        surface: "#F0F0F2",
        graphite: "#2D2D2D",
        "card-dark": "#141416",
        "text-muted": "#6E6E73",
        "border-subtle": "#E5E5EA"
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      borderRadius: {
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        '5xl': '3rem',
      },
      boxShadow: {
        'cinematic': '0 20px 40px -15px rgba(28, 28, 30, 0.08), 0 0 1px 1px rgba(28, 28, 30, 0.04)',
        'cinematic-hover': '0 30px 60px -20px rgba(232, 99, 74, 0.15), 0 0 1px 1px rgba(232, 99, 74, 0.1)',
        'dark-glow': '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(232, 99, 74, 0.2)'
      }
    },
  },
  plugins: [],
}
