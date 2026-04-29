import type { Config } from 'tailwindcss';
import {
  colors,
  fontFamily,
  fontSize,
  spacing,
  borderRadius,
  zIndex,
  blur,
  shadow,
} from './src/tokens';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors,
      fontFamily,
      fontSize,
      spacing,
      borderRadius,
      zIndex,
      backdropBlur: blur,
      blur,
      boxShadow: shadow,
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
} satisfies Config;
