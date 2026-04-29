import type { Config } from 'tailwindcss';
import { colors, fontFamily, fontSize, spacing, borderRadius, zIndex, blur } from './src/tokens';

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
    },
  },
  plugins: [],
} satisfies Config;
