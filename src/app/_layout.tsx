import { DarkTheme, ThemeProvider, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { BrandColors } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();

const BebetehoDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: BrandColors.navyDark,
    card: BrandColors.navyCard,
    text: BrandColors.textPrimary,
    primary: BrandColors.primary,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={BebetehoDarkTheme}>
      <StatusBar barStyle="light-content" backgroundColor={BrandColors.navyDark} />
      <AnimatedSplashOverlay />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: BrandColors.navyDark },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="explore" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
