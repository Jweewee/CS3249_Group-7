// Design System - Theme Tokens for Goldfish App

export const colors = {
  // Primary Colors
  primary: {
    warmBeige: '#F5F1E8',
    softTerracotta: '#D4806A',
    mutedClay: '#B8674F',
  },

  // Secondary Colors
  secondary: {
    sageGreen: '#8B9D83',
    warmGray: '#C9C5BC',
    softCream: '#FFFBF5',
  },

  // Text Colors
  text: {
    primary: '#2D2520',
    secondary: '#6B615A',
    tertiary: '#9A9089',
  },

  // UI Elements
  ui: {
    goldfishMessageBg: '#FFF4E8',
    userMessageBg: 'transparent',
    memoryChip: '#E8DFD6',
    success: '#7A9B6F',
    warning: '#D4A056',
    error: '#C87060',
  },

  // Backgrounds
  background: {
    primary: '#F5F1E8',
    elevated: '#FFFBF5',
    white: '#FFFFFF',
  },

  // Borders
  border: {
    default: '#C9C5BC',
    active: '#D4806A',
  },
} as const;

export const typography = {
  fontFamily: {
    system: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },

  fontSize: {
    h1: '28px',
    h2: '22px',
    h3: '18px',
    body: '16px',
    bodySmall: '14px',
    caption: '12px',
    button: '16px',
    goldfishMessage: '15px',
    userMessage: '16px',
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.3,
    relaxed: 1.4,
    loose: 1.5,
    veryLoose: 1.6,
  },
} as const;

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
} as const;

export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
} as const;

export const shadows = {
  sm: '0 1px 2px rgba(45, 37, 32, 0.08)',
  md: '0 2px 8px rgba(45, 37, 32, 0.12)',
  lg: '0 4px 16px rgba(45, 37, 32, 0.16)',
} as const;

export const dimensions = {
  header: {
    height: '56px',
  },
  dateBar: {
    height: '40px',
  },
  tabBar: {
    height: '60px',
  },
  inputArea: {
    minHeight: '80px',
    maxHeight: '200px',
  },
  messageBubble: {
    maxWidth: '85%',
  },
} as const;

export const animations = {
  standard: '200ms ease',
  modalOpen: '300ms ease-out',
  modalClose: '250ms ease-in',
  tabSwitch: '200ms ease',
  messageFadeIn: '150ms ease',
} as const;

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  dimensions,
  animations,
} as const;

export type Theme = typeof theme;

export default theme;
