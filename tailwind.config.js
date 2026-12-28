/** Colours are named by the job they do. Where each one was sampled is noted beside it. */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        slate: '#49544c',   // logo: the spade and stem
        leaf: '#76bf49',    // logo: the leaves
        hedge: '#376716',   // Facebook banner: deep green
        moss: '#17370b',    // Facebook banner: darkest green. Dark sections
        action: '#c2043b',  // the roses in img-016. Call, send and quote buttons
        ink: '#18241a',     // text: the banner dark green, taken nearly to black
        paper: '#ffffff',
        mist: '#eef5e8',    // second background: the leaf green, very pale
        sky: '#d6ebf5',     // the sky in img-014, slightly deeper
        soil: '#33241c',    // the topsoil in img-029, in shadow
        sun: '#f6cf2d',     // the wild yellow flowers in img-016
      },
      fontFamily: { display: ['Gabarito', 'system-ui', 'sans-serif'], sans: ['"Atkinson Hyperlegible Next"', 'system-ui', 'sans-serif'] },
      maxWidth: { site: '80rem' },
    },
  },
};
