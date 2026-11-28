import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BebetehoButton } from '@/components/bebeteho-button';
import { BebetehoTheme } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { PhoneUtils } from '@/services/phone-utils';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function OtpScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ phone?: string; role?: string }>();
  const { verifyOtp, requestOtp } = useAuth();

  const phone = params.phone || '';
  const role = params.role || '0';

  const [otp, setOtp] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const inputRef = useRef<TextInput>(null);

  // 60-second countdown timer matching Flutter OtpScreen
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (secondsRemaining > 0) {
      timer = setTimeout(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [secondsRemaining]);

  // Focus input automatically
  useEffect(() => {
    const t = setTimeout(() => {
      inputRef.current?.focus();
    }, 400);
    return () => clearTimeout(t);
  }, []);

  const handleResend = async () => {
    if (!canResend || !phone) return;
    try {
      setErrorMessage(null);
      await requestOtp(phone);
      setSecondsRemaining(60);
      setCanResend(false);
      Alert.alert('Notice', 'A new verification code has been sent via SMS.');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to resend code');
    }
  };

  const handleVerify = async () => {
    const cleanOtp = otp.trim();
    if (cleanOtp.length !== 6) {
      setErrorMessage('Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await verifyOtp(phone, cleanOtp);
      if (result.isNewUser) {
        // Redirect to registration screen
        router.replace({
          pathname: '/register',
          params: { phone, role },
        });
      } else {
        // Authenticated existing user
        Alert.alert('Success', 'Phone verified successfully.', [
          {
            text: 'Continue',
            onPress: () => router.replace('/explore'),
          },
        ]);
      }
    } catch (err: any) {
      const msg = err.message || 'Invalid or expired code. Please try again.';
      setErrorMessage(msg);
      Alert.alert('Verification Failed', msg);
    } finally {
      setIsLoading(false);
    }
  };

  // Render 6 OTP digit boxes
  const renderBoxes = () => {
    const digits = otp.split('');
    const boxes = [];
    for (let i = 0; i < 6; i++) {
      const digit = digits[i] || '';
      const isFocused = i === otp.length;
      boxes.push(
        <View
          key={i}
          style={[
            styles.otpBox,
            digit ? styles.otpBoxFilled : null,
            isFocused ? styles.otpBoxFocused : null,
          ]}>
          <Text style={styles.otpDigit}>{digit}</Text>
        </View>
      );
    }
    return boxes;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardContainer}>
      <LinearGradient
        colors={BebetehoTheme.bgGradient}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.container}>
        {/* Background ambient circles */}
        <View style={styles.ambientCircleTop} />
        <View style={styles.ambientCircleBottom} />

        <SafeAreaView style={styles.safeArea}>
          {/* Header Bar with Back Button */}
          <View style={styles.headerBar}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.back()}
              style={styles.backButton}>
              <Ionicons name="arrow-back" size={20} color={BebetehoTheme.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Verification</Text>
            <View style={{ width: 40 }} />
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            <View style={{ height: 20 }} />

            {/* Verification Card matching Flutter */}
            <View style={[styles.card, BebetehoTheme.softShadow]}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={32}
                  color={BebetehoTheme.primary}
                />
              </View>

              <Text style={styles.title}>Enter SMS Code</Text>
              <Text style={styles.subtitle}>
                We sent a 6-digit verification code to
              </Text>
              <Text style={styles.phoneHighlight}>{phone || 'your phone number'}</Text>

              {/* 6 Digit Boxes (Visual) */}
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => inputRef.current?.focus()}
                style={styles.boxesRow}>
                {renderBoxes()}
              </TouchableOpacity>

              {/* Hidden Real TextInput */}
              <TextInput
                ref={inputRef}
                style={styles.hiddenInput}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                maxLength={6}
                value={otp}
                onChangeText={(val) => {
                  setOtp(val.replace(/\D/g, ''));
                  if (errorMessage) setErrorMessage(null);
                }}
                onSubmitEditing={handleVerify}
              />

              {/* Error Message */}
              {errorMessage && (
                <Text style={styles.errorText}>{errorMessage}</Text>
              )}

              {/* Countdown & Resend Option */}
              <View style={styles.resendContainer}>
                {canResend ? (
                  <TouchableOpacity onPress={handleResend} style={styles.resendBtn}>
                    <Text style={styles.resendTextActive}>Resend code via SMS</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.resendTextInactive}>
                    Resend code in {secondsRemaining}s
                  </Text>
                )}
                <Text style={styles.testHintText}>
                  Test/Demo Passcode: 123456
                </Text>
              </View>

              <View style={{ height: 24 }} />

              {/* Verify Action Button */}
              <BebetehoButton
                label="Verify & Continue"
                onPress={handleVerify}
                loading={isLoading}
              />
            </View>

            {/* Wrong Number Option */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.back()}
              style={styles.wrongNumberLink}>
              <Text style={styles.wrongNumberText}>Wrong phone number? Go back</Text>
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
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.4)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BebetehoTheme.onSurface,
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
  card: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.35)',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: BebetehoTheme.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: BebetehoTheme.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: BebetehoTheme.onSurfaceVariant,
    textAlign: 'center',
  },
  phoneHighlight: {
    fontSize: 15,
    fontWeight: '700',
    color: BebetehoTheme.primary,
    marginTop: 4,
    marginBottom: 26,
  },
  boxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 14,
    gap: 8,
  },
  otpBox: {
    flex: 1,
    height: 54,
    borderRadius: 14,
    backgroundColor: BebetehoTheme.surfaceContainerLow,
    borderWidth: 1.5,
    borderColor: 'rgba(189, 200, 209, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpBoxFilled: {
    borderColor: BebetehoTheme.primary,
    backgroundColor: '#FFFFFF',
  },
  otpBoxFocused: {
    borderColor: BebetehoTheme.accent,
    backgroundColor: '#FFFFFF',
  },
  otpDigit: {
    fontSize: 22,
    fontWeight: '800',
    color: BebetehoTheme.onSurface,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  errorText: {
    fontSize: 12,
    color: BebetehoTheme.error,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  resendContainer: {
    marginTop: 18,
    alignItems: 'center',
  },
  resendBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  resendTextActive: {
    fontSize: 14,
    fontWeight: '700',
    color: BebetehoTheme.primary,
    textDecorationLine: 'underline',
  },
  resendTextInactive: {
    fontSize: 13,
    color: BebetehoTheme.outline,
  },
  testHintText: {
    fontSize: 11,
    color: BebetehoTheme.secondary,
    fontWeight: '600',
    marginTop: 8,
    backgroundColor: BebetehoTheme.surfaceContainerLow,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  wrongNumberLink: {
    marginTop: 20,
    paddingVertical: 8,
  },
  wrongNumberText: {
    fontSize: 13,
    color: BebetehoTheme.secondary,
    fontWeight: '600',
  },
});
