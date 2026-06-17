/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: '#0B0A1F',      // main background, darkest at top
        indigo: {
          deep: '#15103A',      // cards and panels
        },
        krishna: '#3A2E8C',     // divine glow and halos
        saffron: '#F47A1E',     // primary buttons and energy
        gold: '#E7B23C',        // headings glow, thin lines, metallic accent
        goldlight: '#FFD98A',   // particles and highlights
        parchment: '#F4EEDD',   // main light text
        mutedgold: '#C9C0A8',   // secondary text
      },
      fontFamily: {
        cormorant: ["'Cormorant Garamond'", 'serif'],
        eb: ["'EB Garamond'", 'Georgia', 'serif'],
        rozha: ["'Rozha One'", 'serif'],
        mukta: ["'Mukta'", 'sans-serif'],
        tiro: ["'Tiro Devanagari Sanskrit'", 'serif'],
      },
    },
  },
  plugins: [],
}
