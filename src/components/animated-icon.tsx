import { Image } from 'expo-image';
import * as SplashScreen from 'expo-splash-screen';
import { useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { BrandColors } from '@/constants/theme';

const DURATION = 700;

export function AnimatedSplashOverlay() {
  const [animate, setAnimate] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const splashKeyframe = new Keyframe({
    0: {
      transform: [{ scale: 1 }],
      opacity: 1,
    },
    40: {
      opacity: 1,
      transform: [{ scale: 1.05 }],
    },
    100: {
      opacity: 0,
      transform: [{ scale: 1.2 }],
      easing: Easing.out(Easing.cubic),
    },
  });

  const image = (
    <Image
      style={styles.image}
      source={require('@/assets/images/app_logo_transparent.png')}
      contentFit="contain"
      transition={200}
    />
  );

  return animate ? (
    <Animated.View
      entering={splashKeyframe.duration(DURATION).withCallback((finished) => {
        'worklet';
        if (finished) {
          scheduleOnRN(setVisible, false);
        }
      })}
      style={styles.splashOverlay}>
      <View style={styles.haloGlow} />
      {image}
    </Animated.View>
  ) : (
    <View
      onLayout={() => {
        SplashScreen.hideAsync().finally(() => {
          setAnimate(true);
        });
      }}
      style={styles.splashOverlay}>
      <View style={styles.haloGlow} />
      {image}
    </View>
  );
}

const logoKeyframe = new Keyframe({
  0: {
    transform: [{ scale: 0.8 }, { translateY: 20 }],
    opacity: 0,
  },
  60: {
    transform: [{ scale: 1.05 }, { translateY: -4 }],
    opacity: 1,
    easing: Easing.out(Easing.cubic),
  },
  100: {
    opacity: 1,
    transform: [{ scale: 1 }, { translateY: 0 }],
    easing: Easing.out(Easing.cubic),
  },
});

const pulseGlow = new Keyframe({
  0: {
    transform: [{ scale: 0.9 }],
    opacity: 0.4,
  },
  50: {
    transform: [{ scale: 1.25 }],
    opacity: 0.8,
  },
  100: {
    transform: [{ scale: 0.9 }],
    opacity: 0.4,
  },
});

export function AnimatedIcon({ size = 120 }: { size?: number }) {
  return (
    <View style={[styles.iconContainer, { width: size * 1.3, height: size * 1.3 }]}>
      <Animated.View
        entering={pulseGlow.duration(3200)}
        style={[
          styles.haloGlow,
          { width: size * 1.4, height: size * 1.4, borderRadius: (size * 1.4) / 2 },
        ]}
      />
      <Animated.View
        entering={logoKeyframe.duration(800)}
        style={[styles.imageContainer, { width: size, height: size }]}>
        <Image
          style={{ width: size, height: size }}
          source={require('@/assets/images/app_logo_transparent.png')}
          contentFit="contain"
          transition={300}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  haloGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(200, 169, 110, 0.18)',
    filter: 'blur(24px)',
  },
  image: {
    width: 140,
    height: 140,
    zIndex: 2,
  },
  splashOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: BrandColors.navyDark,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
});
