import { DefaultTheme, ThemeProvider, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'react-native';

import { BebetehoTheme } from '@/constants/theme';
import { AuthProvider } from '@/context/auth-context';

SplashScreen.preventAutoHideAsync();

const BebetehoAppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: BebetehoTheme.background,
    card: BebetehoTheme.surface,
    text: BebetehoTheme.onSurface,
    primary: BebetehoTheme.primary,
    border: BebetehoTheme.outlineVariant,
  },
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <ThemeProvider value={BebetehoAppTheme}>
        <StatusBar barStyle="dark-content" backgroundColor={BebetehoTheme.background} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: BebetehoTheme.background },
          }}>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="otp" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ headerShown: false }} />
          <Stack.Screen name="explore" options={{ headerShown: false }} />
        </Stack>
      </ThemeProvider>
    </AuthProvider>
  );
}
