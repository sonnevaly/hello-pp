import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        sign: '#123A8C', // street-sign blue
        ink: '#0C1F4D', // text and dark areas
        gold: '#F5B82E', // buttons and highlights
        mist: '#E9EFFB', // pale blue areas
        paper: '#FBF8F1', // page background
      },
      fontFamily: {
        // Headings. Khmer letters are not in the serif, so they use Kantumruy Pro.
        display: ['"Noto Serif Display"', '"Kantumruy Pro Variable"', '"Noto Sans Khmer"', '"Khmer Sangam MN"', 'Georgia', 'serif'],
        sans: ['"Kantumruy Pro Variable"', '"Noto Sans Khmer"', '"Khmer Sangam MN"', 'system-ui', 'sans-serif'],
      },
    },
  },
}
