/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D0B0A',
        smoked: '#171311',
        travertine: '#EAE3D8',
        espresso: '#181412',
        terracotta: '#D94E34',
        bronze: '#C6865A',
        sage: '#8FB996',
        ivory: '#F5F0E8',
        taupe: '#A39A90',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.03em',
        technical: '0.14em',
      },
    },
  },
  plugins: [],
};
