/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const BrandColors = {
  primary: '#00AEEF', // Bebeteho Cyan
  primaryDark: '#0077B6',
  secondary: '#00658D',
  gold: '#C8A96E', // Bebeteho Signature Gold
  goldLight: '#E0C895',
  goldDark: '#9C7A3C',
  green: '#10B981', // Trust Green
  greenDark: '#059669',
  navyDark: '#0D1B2A', // Obsidian Navy Base
  navyCard: '#132338',
  navyLight: '#1B2E4B',
  surface: '#152232',
  surfaceBorder: 'rgba(200, 169, 110, 0.2)',
  surfaceBorderCyan: 'rgba(0, 174, 239, 0.25)',
  textPrimary: '#FFFFFF',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
};

export const Colors = {
  light: {
    text: '#0D1B2A',
    background: '#F8FAFC',
    backgroundElement: '#EDF2F7',
    backgroundSelected: '#E2E8F0',
    textSecondary: '#64748B',
    primary: BrandColors.primary,
    gold: BrandColors.gold,
    card: '#FFFFFF',
    border: '#E2E8F0',
  },
  dark: {
    text: '#FFFFFF',
    background: BrandColors.navyDark,
    backgroundElement: BrandColors.navyCard,
    backgroundSelected: BrandColors.navyLight,
    textSecondary: BrandColors.textSecondary,
    primary: BrandColors.primary,
    gold: BrandColors.gold,
    card: BrandColors.navyCard,
    border: BrandColors.surfaceBorder,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
