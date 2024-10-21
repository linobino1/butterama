import {
  defineConfig,
  presetWebFonts,
  presetTypography,
  presetIcons,
  presetUno,
  presetWind,
} from 'unocss'

export default defineConfig({
  preflights: [
    {
      getCSS() {
        return `
        @font-face {
          font-family: 'Unison';
          font-style: normal;
          font-weight: 700;
          src: url('/fonts/TypeJuice_UnisonProBoldRound.otf') format('opentype');
        }
      `
      },
    },
  ],
  presets: [
    presetUno(),
    presetWind(),
    presetIcons(),
    presetTypography({
      cssExtend: {
        p: {
          'line-height': 1.3,
        },
        h2: {
          'margin-block': '1em',
        },
        h3: {
          'margin-block': '1em',
        },
      },
    }),
    presetWebFonts({
      provider: 'google',
      fonts: {
        sans: {
          // name: 'Work Sans',
          // name: 'Open Sans',
          // name: 'DM Sans',
          // name: 'Libre Franklin',
          // name: 'Inter',
          // name: 'Roboto',
          // name: 'Noto Sans', // ***
          // name: 'Nunito', // gut für fließtext
          name: 'Poppins',
          weights: [400, 500, 700, 800],
        },
        sans2: {
          name: 'Libre Franklin',
          weights: [400, 500, 700, 800],
        },
        sans3: {
          name: 'Inter',
          weights: [400, 500, 700, 800],
        },
      },
    }),
  ],
  theme: {
    fontFamily: {
      headings: 'Unison, sans-serif',
      sans: 'Unison, sans-serif',
    },
    fontSize: {
      // xs: ['12px', '16px'],
      // sm: ['15px', '20px'],
      sm: ['14px', 1.33],
      base: ['16px', 1.33],
      lg: ['18px', 1],
      xl: ['24px', 1.1],
      '2xl': ['38px', 0.8],
      // xl: ['24px', '28px'],
      // '3xl': ['30px', '34px'],
      // '5xl': '48px',
      // '6xl': '55px',
      // '7xl': '72px',
      // '8xl': '96px',
      // '9xl': '128px',
    },
    colors: {
      red: {
        50: '#FFE5E5',
        100: '#FFCCCC',
        200: '#FF9999',
        300: '#FF6666',
        400: '#FF3333',
        500: '#FF0000',
        600: '#CC0000',
        700: '#990000',
        800: '#660000',
        900: '#330000',
        950: '#190000',
      },
      yellow: {
        50: '#FFFAE5',
        100: '#FFF5CC',
        200: '#FFEB99',
        300: '#FFE066',
        400: '#FFD633',
        500: '#FFCC00',
        600: '#CCA300',
        700: '#997A00',
        800: '#665200',
        900: '#332900',
        950: '#191400',
      },
    },
  },
})
