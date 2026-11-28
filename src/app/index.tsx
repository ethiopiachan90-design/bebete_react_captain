import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandColors } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = Math.min(SCREEN_WIDTH - 48, 480);

interface SlideData {
  id: string;
  badgeEn: string;
  badgeAm: string;
  titleEn: string;
  titleAm: string;
  descEn: string;
  descAm: string;
  iconName: keyof typeof Ionicons.glyphMap;
  accentColor: string;
  secondaryIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
}

const SLIDES: SlideData[] = [
  {
    id: 'verified',
    badgeEn: 'VERIFIED PROFESSIONALS',
    badgeAm: 'የተረጋገጡ ባለሙያዎች',
    titleEn: 'Expert Services, Zero Guesswork',
    titleAm: 'የታመነ የቤት አገልግሎት በእጅዎ',
    descEn:
      'Certified plumbers, electricians, cleaners, and specialized artisans thoroughly vetted with Ethiopian ID & technical assessments.',
    descAm:
      'በመታወቂያና በሙያ ፈተና የተረጋገጡ የቧንቧ፣ የኤሌክትሪክ፣ የጽዳትና ሌሎች ልምድ ያላቸው ባለሙያዎች።',
    iconName: 'shield-checkmark',
    accentColor: BrandColors.gold,
  },
  {
    id: 'tracking',
    badgeEn: 'REAL-TIME DISPATCH',
    badgeAm: 'ቀጥታ የካርታ ክትትል',
    titleEn: 'Live Map & Arrival Tracking',
    titleAm: 'ባለሙያዎ እስኪደርስ በቀጥታ ይከታተሉ',
    descEn:
      'Watch your assigned provider navigate to your doorstep with GPS accuracy and instant AfroMessage SMS updates.',
    descAm:
      'የተመደበው ባለሙያ ወደ እርስዎ ሲጓዝ በካርታ ላይ ይመልከቱ፤ ሲደርስም በአፍሮሜሴጅ አፋጣኝ የኤስኤምኤስ መልዕክት ይደርስዎታል።',
    iconName: 'location',
    accentColor: BrandColors.primary,
  },
  {
    id: 'escrow',
    badgeEn: 'SECURE SATISFACTION',
    badgeAm: 'አስተማማኝ ክፍያና ዋስትና',
    titleEn: 'Inspect & Approve Before Sign-off',
    titleAm: 'ስራው ተጠናቆ እስኪረጋገጥ ድረስ ክፍያ አይለቀቅም',
    descEn:
      'Transparent upfront pricing. You review the completed job before final customer approval and payment release.',
    descAm:
      'ግልጽና ፍትሃዊ ዋጋ። ስራው በአግባቡ መጠናቀቁን እርስዎ እስካላረጋገጡ ድረስ ክፍያ አይተላለፍም።',
    iconName: 'checkmark-done-circle',
    accentColor: BrandColors.green,
  },
];

export default function IntroScreen() {
  const router = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAmharic, setIsAmharic] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'customer' | 'provider'>('customer');

  // Motion Shared Values
  const floatY = useSharedValue(0);
  const glowPulse = useSharedValue(0.7);
  const logoScale = useSharedValue(0.85);
  const logoOpacity = useSharedValue(0);
  const heroTextOpacity = useSharedValue(0);
  const heroTextY = useSharedValue(20);
  const cardOpacity = useSharedValue(0);
  const cardScale = useSharedValue(0.96);
  const actionOpacity = useSharedValue(0);

  // Initial cinematic entrance
  useEffect(() => {
    // 1. Logo entrance
    logoScale.value = withTiming(1, {
      duration: 900,
      easing: Easing.out(Easing.back(1.5)),
    });
    logoOpacity.value = withTiming(1, { duration: 800 });

    // 2. Floating motion loop
    floatY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 2400, easing: Easing.inOut(Easing.quad) }),
        withTiming(8, { duration: 2400, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );

    // 3. Glowing aura loop
    glowPulse.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.75, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    // 4. Hero text sequence
    heroTextOpacity.value = withDelay(400, withTiming(1, { duration: 700 }));
    heroTextY.value = withDelay(
      400,
      withTiming(0, { duration: 700, easing: Easing.out(Easing.cubic) })
    );

    // 5. Card sequence
    cardOpacity.value = withDelay(650, withTiming(1, { duration: 600 }));
    cardScale.value = withDelay(
      650,
      withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) })
    );

    // 6. Action buttons
    actionOpacity.value = withDelay(900, withTiming(1, { duration: 600 }));
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Animated Styles
  const floatingLogoStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }, { scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  const auraGlowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowPulse.value }],
    opacity: interpolate(glowPulse.value, [0.75, 1.15], [0.35, 0.75]),
  }));

  const heroTextStyle = useAnimatedStyle(() => ({
    opacity: heroTextOpacity.value,
    transform: [{ translateY: heroTextY.value }],
  }));

  const cardAnimStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ scale: cardScale.value }],
  }));

  const actionAnimStyle = useAnimatedStyle(() => ({
    opacity: actionOpacity.value,
  }));

  const currentSlide = SLIDES[activeSlide];

  return (
    <LinearGradient
      colors={['#070E17', '#0D1B2A', '#050B13']}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Ambient background decorative orbs */}
        <View style={styles.ambientCyanOrb} />
        <View style={styles.ambientGoldOrb} />

        {/* Top Header Bar: Language Switcher & Quick Skip */}
        <View style={styles.headerBar}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setIsAmharic(!isAmharic)}
            style={styles.langPill}>
            <Ionicons name="globe-outline" size={14} color={BrandColors.gold} />
            <Text style={styles.langText}>
              {isAmharic ? 'English' : 'አማርኛ'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push('/explore')}
            style={styles.skipButton}>
            <Text style={styles.skipText}>
              {isAmharic ? 'ዝለል' : 'Skip'}
            </Text>
            <Ionicons name="chevron-forward" size={14} color={BrandColors.textSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Hero Section: 3D Golden House & Green Check Logo */}
          <View style={styles.heroSection}>
            <View style={styles.logoStage}>
              {/* Outer Golden Aura Glow */}
              <Animated.View style={[styles.haloGlow, auraGlowStyle]} />

              {/* Central Floating Logo */}
              <Animated.View style={[styles.logoWrapper, floatingLogoStyle]}>
                <Image
                  source={require('@/assets/images/app_logo_transparent.png')}
                  style={styles.logoImage}
                  resizeMode="contain"
                />
              </Animated.View>
            </View>

            {/* Brand Title and Amharic Monogram */}
            <Animated.View style={[styles.titleBlock, heroTextStyle]}>
              <View style={styles.brandBadge}>
                <View style={styles.brandDot} />
                <Text style={styles.brandBadgeText}>
                  {isAmharic ? 'ቤተሰብና ሙያ' : 'HOME & CRAFT CONCIERGE'}
                </Text>
              </View>

              <Text style={styles.brandTitle}>BEBETEHO</Text>
              <Text style={styles.brandAmharic}>ቤትህ</Text>

              <Text style={styles.brandTagline}>
                {isAmharic
                  ? 'የተረጋገጡ የቤትና የቴክኒክ አገልግሎቶች በፍጥነትና በጥራት'
                  : 'Ethiopia’s Premier On-Demand Home Service Network'}
              </Text>
            </Animated.View>
          </View>

          {/* Interactive Role Switcher Pill */}
          <View style={styles.roleContainer}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSelectedRole('customer')}
              style={[
                styles.roleTab,
                selectedRole === 'customer' && styles.roleTabActive,
              ]}>
              <Ionicons
                name="person"
                size={14}
                color={selectedRole === 'customer' ? BrandColors.primary : BrandColors.textMuted}
              />
              <Text
                style={[
                  styles.roleTabText,
                  selectedRole === 'customer' && styles.roleTabTextActive,
                ]}>
                {isAmharic ? 'ተጠቃሚ (Customer)' : 'I need a Service'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSelectedRole('provider')}
              style={[
                styles.roleTab,
                selectedRole === 'provider' && styles.roleTabActive,
              ]}>
              <Ionicons
                name="briefcase"
                size={14}
                color={selectedRole === 'provider' ? BrandColors.gold : BrandColors.textMuted}
              />
              <Text
                style={[
                  styles.roleTabText,
                  selectedRole === 'provider' && styles.roleTabTextActive,
                ]}>
                {isAmharic ? 'ባለሙያ / ድርጅት' : 'Provider / Agency'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Dynamic Motion Feature Carousel Card */}
          <Animated.View style={[styles.carouselCard, cardAnimStyle]}>
            <LinearGradient
              colors={['rgba(21, 35, 53, 0.9)', 'rgba(13, 27, 42, 0.95)']}
              style={styles.cardGradient}>
              {/* Card Header with Accent Icon */}
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.iconCircle,
                    {
                      borderColor: currentSlide.accentColor,
                      backgroundColor: `${currentSlide.accentColor}18`,
                    },
                  ]}>
                  <Ionicons
                    name={currentSlide.iconName}
                    size={26}
                    color={currentSlide.accentColor}
                  />
                </View>

                <View style={styles.badgeContainer}>
                  <Text style={[styles.slideBadge, { color: currentSlide.accentColor }]}>
                    {isAmharic ? currentSlide.badgeAm : currentSlide.badgeEn}
                  </Text>
                </View>
              </View>

              {/* Card Body */}
              <Text style={styles.slideTitle}>
                {isAmharic ? currentSlide.titleAm : currentSlide.titleEn}
              </Text>

              <Text style={styles.slideDesc}>
                {isAmharic ? currentSlide.descAm : currentSlide.descEn}
              </Text>

              {/* Interactive Pagination Indicators */}
              <View style={styles.paginationRow}>
                {SLIDES.map((slide, index) => {
                  const isActive = index === activeSlide;
                  return (
                    <Pressable
                      key={slide.id}
                      onPress={() => setActiveSlide(index)}
                      style={[
                        styles.pageIndicator,
                        isActive && {
                          width: 28,
                          backgroundColor: slide.accentColor,
                        },
                      ]}
                    />
                  );
                })}
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Trust Highlights Bar */}
          <View style={styles.trustBar}>
            <View style={styles.trustItem}>
              <Ionicons name="star" size={13} color={BrandColors.gold} />
              <Text style={styles.trustText}>4.9/5 Rating</Text>
            </View>
            <View style={styles.trustDivider} />
            <View style={styles.trustItem}>
              <Ionicons name="shield-checkmark" size={13} color={BrandColors.green} />
              <Text style={styles.trustText}>ID Verified</Text>
            </View>
            <View style={styles.trustDivider} />
            <View style={styles.trustItem}>
              <Ionicons name="flash" size={13} color={BrandColors.primary} />
              <Text style={styles.trustText}>Fast Dispatch</Text>
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA Action Bar */}
        <Animated.View style={[styles.bottomActionBar, actionAnimStyle]}>
          {/* Primary CTA Button */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => router.push('/explore')}
            style={styles.primaryButtonTouch}>
            <LinearGradient
              colors={[BrandColors.primary, BrandColors.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.primaryButtonGradient}>
              <Text style={styles.primaryButtonText}>
                {isAmharic
                  ? selectedRole === 'customer'
                    ? 'አገልግሎት ፈልግ (Get Started)'
                    : 'እንደ ባለሙያ ይመዝገቡ (Join Now)'
                  : selectedRole === 'customer'
                  ? 'Explore & Book Services'
                  : 'Register as Provider / Agency'}
              </Text>
              <View style={styles.arrowCircle}>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Secondary CTA */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => router.push('/explore')}
            style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>
              {isAmharic
                ? 'የቀድሞ መለያ አለኝ (Sign In)'
                : 'Already have an account? Sign In'}
            </Text>
          </TouchableOpacity>

          {/* Micro Footer Note */}
          <Text style={styles.footerNote}>
            Powered by AfroMessage OTP • Addis Ababa, Ethiopia
          </Text>
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.navyDark,
  },
  safeArea: {
    flex: 1,
  },
  ambientCyanOrb: {
    position: 'absolute',
    top: -60,
    left: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(0, 174, 239, 0.12)',
  },
  ambientGoldOrb: {
    position: 'absolute',
    top: 200,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(200, 169, 110, 0.08)',
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    zIndex: 20,
  },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(200, 169, 110, 0.3)',
    gap: 6,
  },
  langText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 2,
  },
  skipText: {
    color: BrandColors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    alignItems: 'center',
  },
  heroSection: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  logoStage: {
    width: 170,
    height: 170,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  haloGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(200, 169, 110, 0.22)',
  },
  logoWrapper: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  logoImage: {
    width: 135,
    height: 135,
  },
  titleBlock: {
    alignItems: 'center',
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 174, 239, 0.1)',
    borderColor: 'rgba(0, 174, 239, 0.3)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
    gap: 6,
  },
  brandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: BrandColors.primary,
  },
  brandBadgeText: {
    color: BrandColors.primary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 4,
    textAlign: 'center',
  },
  brandAmharic: {
    color: BrandColors.gold,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
    letterSpacing: 1,
  },
  brandTagline: {
    color: BrandColors.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
    maxWidth: 320,
  },
  roleContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 16,
    width: CARD_WIDTH,
  },
  roleTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  roleTabActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  roleTabText: {
    color: BrandColors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  roleTabTextActive: {
    color: '#FFFFFF',
  },
  carouselCard: {
    width: CARD_WIDTH,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(200, 169, 110, 0.25)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 16,
  },
  cardGradient: {
    padding: 20,
    borderRadius: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  slideBadge: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  slideTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    lineHeight: 24,
  },
  slideDesc: {
    color: BrandColors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
  },
  paginationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pageIndicator: {
    width: 8,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  trustBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 8,
    marginBottom: 10,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  trustText: {
    color: BrandColors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  trustDivider: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: BrandColors.textMuted,
  },
  bottomActionBar: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 8,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    alignItems: 'center',
    gap: 10,
  },
  primaryButtonTouch: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: BrandColors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    gap: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  arrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  secondaryButtonText: {
    color: BrandColors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  footerNote: {
    color: BrandColors.textMuted,
    fontSize: 10,
    letterSpacing: 0.4,
    marginTop: 2,
  },
});
