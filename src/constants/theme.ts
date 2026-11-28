import { Platform } from 'react-native';

/**
 * Exact design tokens ported from Flutter BebetehoTheme (lib/theme/theme.dart)
 */
export const BebetehoTheme = {
  // Primary brand navy & darks
  primary: '#112433', // Bebeteho Dark Navy
  primaryDark: '#09141D',
  primaryNavyLight: '#2A4B66',

  // Backgrounds & Surfaces
  background: '#F8F9FF',
  surface: '#FFFFFF',
  surfaceContainerLow: '#EFF4FF',
  secondaryContainer: '#CFE3EE',

  // Text & Typography
  onSurface: '#0B1C30',
  onSurfaceVariant: '#3E4850',
  secondary: '#4F616A',

  // Signature Accent (Logo Gold)
  accent: '#C9A86A', // Gold from Bebeteho logo
  tertiary: '#7C5800',

  // Borders & Outlines
  outline: '#6E7881',
  outlineVariant: '#BDC8D1',

  // Functional Colors
  error: '#BA1A1A',
  success: '#10B981',

  // Exact Flutter Gradients
  bgGradient: ['#F0F4F8', '#F8F9FF'] as const,
  logoGradient: ['#112433', '#2A4B66'] as const,

  // Soft Box Shadows (matching Flutter BebetehoTheme.softShadow)
  softShadow: {
    shadowColor: '#112433',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },

  buttonShadow: {
    shadowColor: '#09141D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },

  borderRadius: {
    sm: 12,
    md: 18,
    card: 28,
    pill: 30,
  },
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    serif: 'Georgia',
    rounded: 'System',
    mono: 'Courier',
  },
  default: {
    sans: 'Roboto',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },
});
