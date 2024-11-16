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
      black: '#272624',
      red: {
        50: '#FDE3E5',
        100: '#FAC1C7',
        200: '#F68893',
        300: '#F14B5C',
        400: '#E81227',
        500: '#AC0D1C',
        600: '#890A17',
        700: '#680812',
        800: '#47050C',
        900: '#210306',
        950: '#130103',
      },
      yellow: {
        50: '#FBF6E9',
        100: '#F7EDD4',
        200: '#F0DAA8',
        300: '#E8C87D',
        400: '#DFB44E',
        500: '#D5A026',
        600: '#A97F1E',
        700: '#826217',
        800: '#57410F',
        900: '#2B2108',
        950: '#161004',
      },
    },
  },
})
