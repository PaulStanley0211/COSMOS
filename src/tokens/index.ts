/**
 * Cosmos Liquid Glass — design tokens.
 * Single source of truth. Tailwind config and CSS custom properties both read from here.
 */

export const colors = {
  void: '#050505',
  background: '#050505',
  'on-background': '#e5e2e1',

  surface: '#131313',
  'surface-dim': '#131313',
  'surface-bright': '#3a3939',
  'surface-container-lowest': '#0e0e0e',
  'surface-container-low': '#1c1b1b',
  'surface-container': '#201f1f',
  'surface-container-high': '#2a2a2a',
  'surface-container-highest': '#353534',
  'surface-variant': '#353534',
  'surface-tint': '#c6c6c7',
  'on-surface': '#e5e2e1',
  'on-surface-variant': '#c4c7c8',
  'inverse-surface': '#e5e2e1',
  'inverse-on-surface': '#313030',
  'inverse-primary': '#5d5f5f',

  primary: '#ffffff',
  'on-primary': '#2f3131',
  'primary-container': '#e2e2e2',
  'on-primary-container': '#636565',
  'primary-fixed': '#e2e2e2',
  'primary-fixed-dim': '#c6c6c7',
  'on-primary-fixed': '#1a1c1c',
  'on-primary-fixed-variant': '#454747',

  secondary: '#c0c1ff',
  'on-secondary': '#1000a9',
  'secondary-container': '#3131c0',
  'on-secondary-container': '#b0b2ff',
  'secondary-fixed': '#e1e0ff',
  'secondary-fixed-dim': '#c0c1ff',
  'on-secondary-fixed': '#07006c',
  'on-secondary-fixed-variant': '#2f2ebe',

  tertiary: '#ffffff',
  'on-tertiary': '#68000a',
  'tertiary-container': '#ffdad7',
  'on-tertiary-container': '#cb001e',
  'tertiary-fixed': '#ffdad7',
  'tertiary-fixed-dim': '#ffb3ad',
  'on-tertiary-fixed': '#410004',
  'on-tertiary-fixed-variant': '#930012',

  outline: '#8e9192',
  'outline-variant': '#444748',

  error: '#ffb4ab',
  'on-error': '#690005',
  'error-container': '#93000a',
  'on-error-container': '#ffdad6',
} as const;

export const fontFamily = {
  display: ['Space Grotesk', 'sans-serif'],
  body: ['Manrope', 'sans-serif'],
  mono: ['Space Grotesk', 'sans-serif'],
} as const;

export const fontSize = {
  'display-xl': ['64px', { lineHeight: '1.1', letterSpacing: '0.05em', fontWeight: '300' }],
  'display-lg': ['40px', { lineHeight: '1.2', letterSpacing: '0.02em', fontWeight: '400' }],
  'display-md': ['24px', { lineHeight: '1.3', letterSpacing: '0.02em', fontWeight: '500' }],
  'body-lg':    ['18px', { lineHeight: '1.6', letterSpacing: '0.01em', fontWeight: '400' }],
  'body-md':    ['16px', { lineHeight: '1.6', letterSpacing: '0em',    fontWeight: '400' }],
  'label-sm':   ['12px', { lineHeight: '1',   letterSpacing: '0.1em',  fontWeight: '600' }],
  'label-xs':   ['10px', { lineHeight: '1',   letterSpacing: '0.2em',  fontWeight: '600' }],
} as const;

export const spacing = {
  unit: '8px',
  gutter: '24px',
  margin: '64px',
  glass: '32px',
} as const;

export const borderRadius = {
  none: '0',
  sm: '0.25rem',
  DEFAULT: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  '2xl': '2rem',
  '3xl': '3rem',
  full: '9999px',
} as const;

export const zIndex = {
  base: '0',
  raised: '10',
  sticky: '40',
  overlay: '50',
  modal: '60',
} as const;

export const blur = {
  glass: '20px',
  'glass-heavy': '40px',
  nebula: '120px',
} as const;

export const shadow = {
  glow: '0 0 40px rgba(255, 255, 255, 0.3)',
  'glow-soft': '0 0 8px rgba(255, 255, 255, 0.5)',
  'glow-secondary': '0 0 24px rgba(192, 193, 255, 0.35)',
} as const;

export const motion = {
  ease: {
    standard: [0.25, 0.46, 0.45, 0.94] as const,
    sharp: [0.76, 0, 0.24, 1] as const,
    overshoot: [0.34, 1.56, 0.64, 1] as const,
  },
  duration: {
    fast: 0.2,
    base: 0.3,
    slow: 0.65,
    slower: 0.7,
    line: 0.9,
    counter: 1.4,
  },
  stagger: {
    word: 0.1,
    item: 0.09,
  },
} as const;
