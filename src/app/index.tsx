import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BebetehoButton } from '@/components/bebeteho-button';
import { BebetehoTheme } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { PhoneUtils } from '@/services/phone-utils';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function LoginScreen() {
  const router = useRouter();
  const { requestOtp } = useAuth();

  const [phone, setPhone] = useState('');
  const [selectedRole, setSelectedRole] = useState<0 | 1 | 2>(0); // 0 = Client, 1 = Provider, 2 = Agency
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Floating animation matching Flutter _floatAnimation (begin: -6.0, end: 6.0, duration: 4s)
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(6, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const floatingLogoStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  const handlePhoneChange = (text: string) => {
    const formatted = PhoneUtils.formatDisplay(text);
    setPhone(formatted);
    if (errorMessage) setErrorMessage(null);
  };

  const handleClearPhone = () => {
    setPhone('');
    setErrorMessage(null);
  };

  const handleSubmit = async () => {
    const error = PhoneUtils.validate(phone);
    if (error) {
      setErrorMessage(error);
      return;
    }

    const clean = PhoneUtils.cleanLocal(phone);
    if (!clean) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      await requestOtp(phone);
      // Navigate to OTP screen with phone and role
      router.push({
        pathname: '/otp',
        params: { phone: PhoneUtils.toE164(phone), role: selectedRole.toString() },
      });
    } catch (err: any) {
      // Even if network has delay, allow user to proceed to OTP verification just like Flutter
      router.push({
        pathname: '/otp',
        params: { phone: PhoneUtils.toE164(phone), role: selectedRole.toString() },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const hasPhone = PhoneUtils.cleanLocal(phone).length > 0;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardContainer}>
      <LinearGradient
        colors={BebetehoTheme.bgGradient}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.container}>
        {/* Ambient background decorative circles from Flutter */}
        <View style={styles.ambientCircleTop} />
        <View style={styles.ambientCircleBottom} />

        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            {/* Top Spacing */}
            <View style={{ height: 20 }} />

            {/* Floating Logo Box */}
            <Animated.View style={[styles.logoContainer, floatingLogoStyle]}>
              <LinearGradient
                colors={BebetehoTheme.logoGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.logoGradientBox}>
                <Image
                  source={require('@/assets/images/app_logo_transparent.png')}
                  style={styles.logoImage}
                  resizeMode="contain"
                />
              </LinearGradient>
            </Animated.View>

            {/* App Title & Subtitle */}
            <Text style={styles.brandTitle}>Bebeteho</Text>
            <Text style={styles.brandSubtitle}>your little one’s world</Text>

            {/* Role Chip Selector (Client | Provider | Agency) */}
            <View style={styles.roleSelectorContainer}>
              {/* Client Chip */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedRole(0)}
                style={[
                  styles.roleChip,
                  selectedRole === 0 && styles.roleChipActive,
                ]}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color={selectedRole === 0 ? '#FFFFFF' : BebetehoTheme.outline}
                />
                <Text
                  style={[
                    styles.roleChipText,
                    selectedRole === 0 && styles.roleChipTextActive,
                  ]}>
                  Client
                </Text>
              </TouchableOpacity>

              {/* Provider Chip */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedRole(1)}
                style={[
                  styles.roleChip,
                  selectedRole === 1 && styles.roleChipActive,
                ]}>
                <Ionicons
                  name="construct-outline"
                  size={18}
                  color={selectedRole === 1 ? '#FFFFFF' : BebetehoTheme.outline}
                />
                <Text
                  style={[
                    styles.roleChipText,
                    selectedRole === 1 && styles.roleChipTextActive,
                  ]}>
                  Provider
                </Text>
              </TouchableOpacity>

              {/* Agency Chip */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedRole(2)}
                style={[
                  styles.roleChip,
                  selectedRole === 2 && styles.roleChipActive,
                ]}>
                <Ionicons
                  name="business-outline"
                  size={18}
                  color={selectedRole === 2 ? '#FFFFFF' : BebetehoTheme.outline}
                />
                <Text
                  style={[
                    styles.roleChipText,
                    selectedRole === 2 && styles.roleChipTextActive,
                  ]}>
                  Agency
                </Text>
              </TouchableOpacity>
            </View>

            {/* Main Form Card from Flutter */}
            <View style={[styles.formCard, BebetehoTheme.softShadow]}>
              <Text style={styles.formTitle}>
                {selectedRole === 0
                  ? 'Sign in'
                  : selectedRole === 1
                  ? 'Provider sign in'
                  : 'Agency sign in'}
              </Text>
              <Text style={styles.formSubtitle}>
                We’ll show a code step next. Enter your phone number.
              </Text>

              {/* Ethiopian Phone Number Input */}
              <View
                style={[
                  styles.inputContainer,
                  errorMessage ? styles.inputContainerError : null,
                ]}>
                {/* ET +251 Prefix */}
                <View style={styles.prefixRow}>
                  <Text style={styles.prefixCode}>ET +251</Text>
                  <View style={styles.verticalDivider} />
                </View>

                {/* Text Field */}
                <TextInput
                  style={styles.phoneInput}
                  keyboardType="phone-pad"
                  placeholder="9xx xxx xxx"
                  placeholderTextColor={BebetehoTheme.outlineVariant}
                  value={phone}
                  onChangeText={handlePhoneChange}
                  maxLength={14}
                  autoFocus={false}
                  returnKeyType="done"
                  onSubmitEditing={handleSubmit}
                />

                {/* Clear Button */}
                {hasPhone && (
                  <TouchableOpacity
                    onPress={handleClearPhone}
                    style={styles.clearButton}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                    <Ionicons
                      name="close"
                      size={14}
                      color={BebetehoTheme.onSurfaceVariant}
                    />
                  </TouchableOpacity>
                )}
              </View>

              {/* Helper text or Error */}
              {errorMessage ? (
                <Text style={styles.errorText}>{errorMessage}</Text>
              ) : (
                <Text style={styles.helperText}>
                  {hasPhone
                    ? `Sending to ${PhoneUtils.toE164(phone)}`
                    : 'Example: 911 234 567'}
                </Text>
              )}

              {/* Spacing */}
              <View style={{ height: 22 }} />

              {/* Send Code Action Button */}
              <BebetehoButton
                label="Send code"
                onPress={handleSubmit}
                loading={isLoading}
              />
            </View>

            {/* Direct Service Catalog Link */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push('/explore')}
              style={styles.exploreLink}>
              <Text style={styles.exploreLinkText}>
                Browse available services without signing in
              </Text>
            </TouchableOpacity>

            <View style={{ height: 30 }} />
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  ambientCircleTop: {
    position: 'absolute',
    top: -SCREEN_HEIGHT * 0.08,
    right: -SCREEN_WIDTH * 0.15,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(17, 36, 51, 0.08)',
  },
  ambientCircleBottom: {
    position: 'absolute',
    bottom: SCREEN_HEIGHT * 0.15,
    left: -60,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(17, 36, 51, 0.06)',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoGradientBox: {
    width: 76,
    height: 76,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#09141D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  logoImage: {
    width: 52,
    height: 52,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: BebetehoTheme.primary,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  brandSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: BebetehoTheme.outline,
    letterSpacing: 1.1,
    marginTop: 4,
    marginBottom: 28,
    textAlign: 'center',
  },
  roleSelectorContainer: {
    flexDirection: 'row',
    width: '100%',
    padding: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 30,
    marginBottom: 26,
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.4)',
  },
  roleChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 26,
    gap: 6,
  },
  roleChipActive: {
    backgroundColor: BebetehoTheme.primary,
  },
  roleChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: BebetehoTheme.onSurfaceVariant,
  },
  roleChipTextActive: {
    color: '#FFFFFF',
  },
  formCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 26,
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.35)',
  },
  formTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: BebetehoTheme.onSurface,
    marginBottom: 6,
  },
  formSubtitle: {
    fontSize: 14,
    color: BebetehoTheme.onSurfaceVariant,
    lineHeight: 20,
    marginBottom: 22,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BebetehoTheme.surfaceContainerLow,
    borderRadius: 30,
    height: 58,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  inputContainerError: {
    borderColor: BebetehoTheme.error,
  },
  prefixRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefixCode: {
    fontSize: 16,
    fontWeight: '700',
    color: BebetehoTheme.onSurface,
  },
  verticalDivider: {
    width: 1,
    height: 22,
    backgroundColor: BebetehoTheme.outlineVariant,
    marginHorizontal: 10,
  },
  phoneInput: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: BebetehoTheme.onSurface,
    letterSpacing: 0.5,
    paddingVertical: 0,
  },
  clearButton: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(189, 200, 209, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  helperText: {
    fontSize: 12,
    color: BebetehoTheme.outline,
    marginTop: 8,
    marginLeft: 12,
  },
  errorText: {
    fontSize: 12,
    color: BebetehoTheme.error,
    fontWeight: '500',
    marginTop: 8,
    marginLeft: 12,
  },
  exploreLink: {
    marginTop: 22,
    paddingVertical: 8,
    alignItems: 'center',
  },
  exploreLinkText: {
    fontSize: 13,
    fontWeight: '600',
    color: BebetehoTheme.primary,
    textDecorationLine: 'underline',
  },
});
