/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F5EF',
        linen: '#EAE7DE',
        forest: '#172522',
        evergreen: '#222E29',
        charcoal: '#292B28',
        stone: '#77766E',
        bronze: '#B18B65',
        sage: '#A8B1A1',
        hairline: '#DDDAD1'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Manrope"', 'Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif']
      },
      letterSpacing: {
        editorial: '0.16em',
        wordmark: '0.24em'
      },
      maxWidth: {
        editorial: '1320px',
        reading: '740px'
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
