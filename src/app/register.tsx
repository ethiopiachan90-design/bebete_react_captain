import React, { useState } from 'react';
import {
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

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function RegisterScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ phone?: string; role?: string }>();
  const { registerCustomer } = useAuth();

  const phone = params.phone || '';

  const [fullName, setFullName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'prefer_not_to_say'>('prefer_not_to_say');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!phone) {
      setErrorMessage('Phone number missing. Please go back and verify phone.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      await registerCustomer({
        phone,
        fullName: fullName.trim(),
        neighborhood: neighborhood.trim() || undefined,
        email: email.trim() || undefined,
        gender,
      });

      Alert.alert('Welcome to Bebeteho', 'Your account has been created successfully.', [
        {
          text: 'Get Started',
          onPress: () => router.replace('/explore'),
        },
      ]);
    } catch (err: any) {
      const msg = err.message || 'Failed to complete registration';
      setErrorMessage(msg);
      Alert.alert('Registration Notice', msg);
    } finally {
      setIsLoading(false);
    }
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
        <View style={styles.ambientCircleTop} />
        <View style={styles.ambientCircleBottom} />

        <SafeAreaView style={styles.safeArea}>
          {/* Header Bar */}
          <View style={styles.headerBar}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.back()}
              style={styles.backButton}>
              <Ionicons name="arrow-back" size={20} color={BebetehoTheme.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Profile Setup</Text>
            <View style={{ width: 40 }} />
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            <View style={{ height: 16 }} />

            <View style={[styles.card, BebetehoTheme.softShadow]}>
              <Text style={styles.title}>Complete your profile</Text>
              <Text style={styles.subtitle}>
                Just a few details so providers know who they are helping in your area.
              </Text>

              {/* Full Name Field */}
              <Text style={styles.fieldLabel}>Full Name</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color={BebetehoTheme.outline}
                  style={styles.fieldIcon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Abebe Kebede"
                  placeholderTextColor={BebetehoTheme.outlineVariant}
                  value={fullName}
                  onChangeText={(val) => {
                    setFullName(val);
                    if (errorMessage) setErrorMessage(null);
                  }}
                />
              </View>

              {/* Neighborhood / Location Field */}
              <Text style={styles.fieldLabel}>Neighborhood / Sub-city</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="location-outline"
                  size={18}
                  color={BebetehoTheme.outline}
                  style={styles.fieldIcon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Bole, Yeka, CMC"
                  placeholderTextColor={BebetehoTheme.outlineVariant}
                  value={neighborhood}
                  onChangeText={setNeighborhood}
                />
              </View>

              {/* Email (Optional) */}
              <Text style={styles.fieldLabel}>Email Address (Optional)</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={BebetehoTheme.outline}
                  style={styles.fieldIcon}
                />
                <TextInput
                  style={styles.textInput}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="e.g. name@example.com"
                  placeholderTextColor={BebetehoTheme.outlineVariant}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              {/* Gender Radio Row */}
              <Text style={styles.fieldLabel}>Gender (Optional)</Text>
              <View style={styles.genderRow}>
                {[
                  { key: 'male', label: 'Male' },
                  { key: 'female', label: 'Female' },
                  { key: 'prefer_not_to_say', label: 'Other' },
                ].map((item) => (
                  <TouchableOpacity
                    key={item.key}
                    activeOpacity={0.8}
                    onPress={() => setGender(item.key as any)}
                    style={[
                      styles.genderChip,
                      gender === item.key && styles.genderChipActive,
                    ]}>
                    <Text
                      style={[
                        styles.genderText,
                        gender === item.key && styles.genderTextActive,
                      ]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Error Message */}
              {errorMessage && (
                <Text style={styles.errorText}>{errorMessage}</Text>
              )}

              <View style={{ height: 26 }} />

              {/* Submit Button */}
              <BebetehoButton
                label="Create Account"
                onPress={handleSubmit}
                loading={isLoading}
              />
            </View>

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
    width: 200,
    height: 200,
    borderRadius: 100,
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
    paddingVertical: 26,
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.35)',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: BebetehoTheme.onSurface,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: BebetehoTheme.onSurfaceVariant,
    lineHeight: 20,
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: BebetehoTheme.onSurface,
    marginBottom: 6,
    marginTop: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BebetehoTheme.surfaceContainerLow,
    borderRadius: 30,
    height: 54,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.3)',
    marginBottom: 6,
  },
  fieldIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: BebetehoTheme.onSurface,
    fontWeight: '500',
  },
  genderRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  genderChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: BebetehoTheme.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  genderChipActive: {
    backgroundColor: BebetehoTheme.primary,
    borderColor: BebetehoTheme.primary,
  },
  genderText: {
    fontSize: 13,
    fontWeight: '600',
    color: BebetehoTheme.onSurfaceVariant,
  },
  genderTextActive: {
    color: '#FFFFFF',
  },
  errorText: {
    fontSize: 12,
    color: BebetehoTheme.error,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
  },
});
