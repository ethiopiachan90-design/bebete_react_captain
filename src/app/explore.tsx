import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BebetehoTheme } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface ServiceCategory {
  id: string;
  name: string;
  amharic: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  count: number;
}

const CATEGORIES: ServiceCategory[] = [
  { id: '1', name: 'Plumbing', amharic: 'የቧንቧ ስራ', icon: 'water-outline', color: BebetehoTheme.primary, count: 42 },
  { id: '2', name: 'Electrical', amharic: 'የኤሌክትሪክ ስራ', icon: 'flash-outline', color: BebetehoTheme.accent, count: 38 },
  { id: '3', name: 'Cleaning', amharic: 'የቤት ጽዳት', icon: 'sparkles-outline', color: BebetehoTheme.secondary, count: 65 },
  { id: '4', name: 'Appliance Repair', amharic: 'የቤት እቃዎች ጥገና', icon: 'build-outline', color: BebetehoTheme.primary, count: 29 },
  { id: '5', name: 'Painting', amharic: 'የቀለም ቅብ', icon: 'color-palette-outline', color: BebetehoTheme.accent, count: 24 },
  { id: '6', name: 'Carpentry', amharic: 'የአናፂነት ስራ', icon: 'hammer-outline', color: BebetehoTheme.secondary, count: 31 },
  { id: '7', name: 'Moving & Delivery', amharic: 'ዕቃ ማጓጓዝ', icon: 'car-outline', color: BebetehoTheme.primary, count: 19 },
  { id: '8', name: 'Salon & Barber', amharic: 'የውበትና ፀጉር ስራ', icon: 'cut-outline', color: BebetehoTheme.accent, count: 47 },
];

export default function ExploreScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCategories = CATEGORIES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.amharic.includes(searchQuery)
  );

  return (
    <LinearGradient
      colors={BebetehoTheme.bgGradient}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.back()}
            style={styles.backButton}>
            <Ionicons name="arrow-back" size={20} color={BebetehoTheme.primary} />
          </TouchableOpacity>

          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Bebeteho Services</Text>
            <Text style={styles.headerSubtitle}>
              {user ? `Logged in: ${user.phone}` : 'Addis Ababa Service Network'}
            </Text>
          </View>

          {user ? (
            <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
              <Ionicons name="log-out-outline" size={20} color={BebetehoTheme.error} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => router.push('/')} style={styles.loginBtn}>
              <Text style={styles.loginBtnText}>Sign In</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Search Input Box */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color={BebetehoTheme.outline} />
          <TextInput
            placeholder="Search plumber, electrician, cleaning..."
            placeholderTextColor={BebetehoTheme.outlineVariant}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={BebetehoTheme.outlineVariant} />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Top Info Banner in Bebeteho Dark Navy */}
          <View style={[styles.banner, BebetehoTheme.softShadow]}>
            <View style={styles.bannerContent}>
              <Text style={styles.bannerBadge}>AFROMESSAGE VERIFIED</Text>
              <Text style={styles.bannerTitle}>Find Verified Pros in Minutes</Text>
              <Text style={styles.bannerDesc}>
                Real-time booking, live tracking, and upfront pricing across all sub-cities.
              </Text>
            </View>
            <View style={styles.bannerIconBox}>
              <Ionicons name="shield-checkmark-outline" size={28} color="#FFFFFF" />
            </View>
          </View>

          {/* Categories Section Header */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Service Categories</Text>
            <Text style={styles.sectionSubtitle}>
              {filteredCategories.length} categories available
            </Text>
          </View>

          {/* Category Cards Grid */}
          <View style={styles.grid}>
            {filteredCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => setSelectedCategory(isSelected ? null : cat.id)}
                  style={[
                    styles.catCard,
                    BebetehoTheme.softShadow,
                    isSelected && {
                      borderColor: BebetehoTheme.primary,
                      borderWidth: 2,
                      backgroundColor: '#FFFFFF',
                    },
                  ]}>
                  <View
                    style={[
                      styles.iconBox,
                      { backgroundColor: BebetehoTheme.surfaceContainerLow },
                    ]}>
                    <Ionicons name={cat.icon} size={24} color={cat.color} />
                  </View>
                  <Text style={styles.catName}>{cat.name}</Text>
                  <Text style={styles.catAmharic}>{cat.amharic}</Text>
                  <Text style={styles.catCount}>{cat.count} verified pros</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Quick Notice */}
          <View style={styles.infoBox}>
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={BebetehoTheme.primary}
            />
            <Text style={styles.infoText}>
              Every booking is protected by AfroMessage SMS verification and customer completion sign-off.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(189, 200, 209, 0.3)',
    gap: 12,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.4)',
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    color: BebetehoTheme.onSurface,
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: BebetehoTheme.secondary,
    fontSize: 11,
    marginTop: 1,
  },
  loginBtn: {
    backgroundColor: BebetehoTheme.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  loginBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  logoutBtn: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    marginHorizontal: 20,
    marginTop: 14,
    paddingHorizontal: 16,
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.5)',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: BebetehoTheme.onSurface,
    fontSize: 14,
    padding: 0,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BebetehoTheme.primary,
    padding: 18,
    borderRadius: 22,
    marginBottom: 22,
  },
  bannerContent: {
    flex: 1,
    paddingRight: 10,
  },
  bannerBadge: {
    color: BebetehoTheme.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  bannerDesc: {
    color: BebetehoTheme.secondaryContainer,
    fontSize: 11,
    lineHeight: 16,
  },
  bannerIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    color: BebetehoTheme.onSurface,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: BebetehoTheme.secondary,
    fontSize: 12,
    marginTop: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  catCard: {
    width: (SCREEN_WIDTH - 52) / 2,
    maxWidth: 240,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.3)',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  catName: {
    color: BebetehoTheme.onSurface,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  catAmharic: {
    color: BebetehoTheme.secondary,
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 6,
  },
  catCount: {
    color: BebetehoTheme.outline,
    fontSize: 10,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BebetehoTheme.surfaceContainerLow,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(189, 200, 209, 0.3)',
    gap: 10,
  },
  infoText: {
    color: BebetehoTheme.onSurfaceVariant,
    fontSize: 11,
    flex: 1,
    lineHeight: 16,
  },
});
