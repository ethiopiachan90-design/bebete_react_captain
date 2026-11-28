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
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandColors } from '@/constants/theme';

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
  { id: '1', name: 'Plumbing', amharic: 'የቧንቧ ስራ', icon: 'water', color: '#00AEEF', count: 42 },
  { id: '2', name: 'Electrical', amharic: 'የኤሌክትሪክ ስራ', icon: 'flash', color: '#F59E0B', count: 38 },
  { id: '3', name: 'Cleaning', amharic: 'የቤት ጽዳት', icon: 'sparkles', color: '#10B981', count: 65 },
  { id: '4', name: 'Appliance Repair', amharic: 'የቤት እቃዎች ጥገና', icon: 'build', color: '#EC4899', count: 29 },
  { id: '5', name: 'Painting', amharic: 'የቀለም ቅብ', icon: 'color-palette', color: '#8B5CF6', count: 24 },
  { id: '6', name: 'Carpentry', amharic: 'የአናፂነት ስራ', icon: 'hammer', color: '#C8A96E', count: 31 },
  { id: '7', name: 'Moving & Delivery', amharic: 'ዕቃ ማጓጓዝ', icon: 'car', color: '#3B82F6', count: 19 },
  { id: '8', name: 'Salon & Barber', amharic: 'የውበትና ፀጉር ስራ', icon: 'cut', color: '#F43F5E', count: 47 },
];

export default function ExploreScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCategories = CATEGORIES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.amharic.includes(searchQuery)
  );

  return (
    <LinearGradient
      colors={['#070E17', '#0D1B2A', '#050B13']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header with Back Navigation */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.back()}
            style={styles.backButton}>
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Bebeteho Services</Text>
            <Text style={styles.headerSubtitle}>አገልግሎቶች • Addis Ababa</Text>
          </View>
          <View style={styles.badgeMini}>
            <Ionicons name="shield-checkmark" size={14} color={BrandColors.green} />
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color={BrandColors.textSecondary} />
          <TextInput
            placeholder="Search plumber, electrician, cleaning..."
            placeholderTextColor={BrandColors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={BrandColors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Featured Hero Banner */}
          <LinearGradient
            colors={['rgba(0, 174, 239, 0.15)', 'rgba(200, 169, 110, 0.1)']}
            style={styles.banner}>
            <View style={styles.bannerContent}>
              <View style={styles.bannerBadge}>
                <Text style={styles.bannerBadgeText}>100% SATISFACTION GUARANTEED</Text>
              </View>
              <Text style={styles.bannerTitle}>Find Verified Pros in Minutes</Text>
              <Text style={styles.bannerDesc}>
                Real-time booking, GPS tracking, and transparent upfront rates across all sub-cities.
              </Text>
            </View>
            <Ionicons name="sparkles" size={32} color={BrandColors.gold} />
          </LinearGradient>

          {/* Categories Section Header */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All Service Categories</Text>
            <Text style={styles.sectionSubtitle}>
              {filteredCategories.length} categories available
            </Text>
          </View>

          {/* Category Grid */}
          <View style={styles.grid}>
            {filteredCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => setSelectedCategory(isSelected ? null : cat.id)}
                  style={[
                    styles.catCard,
                    isSelected && { borderColor: cat.color, backgroundColor: `${cat.color}15` },
                  ]}>
                  <View style={[styles.iconBox, { backgroundColor: `${cat.color}20` }]}>
                    <Ionicons name={cat.icon} size={24} color={cat.color} />
                  </View>
                  <Text style={styles.catName}>{cat.name}</Text>
                  <Text style={styles.catAmharic}>{cat.amharic}</Text>
                  <Text style={styles.catCount}>{cat.count} verified pros</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Quick Info Box */}
          <View style={styles.infoBox}>
            <Ionicons name="information-circle-outline" size={20} color={BrandColors.gold} />
            <Text style={styles.infoText}>
              Need immediate assistance? AfroMessage OTP secures every booking with zero advance risk.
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
    backgroundColor: BrandColors.navyDark,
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
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    gap: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: BrandColors.textSecondary,
    fontSize: 11,
    marginTop: 1,
  },
  badgeMini: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 14,
    marginHorizontal: 20,
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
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
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(200, 169, 110, 0.25)',
    marginBottom: 20,
  },
  bannerContent: {
    flex: 1,
    paddingRight: 10,
  },
  bannerBadge: {
    backgroundColor: 'rgba(200, 169, 110, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  bannerBadgeText: {
    color: BrandColors.gold,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  bannerDesc: {
    color: BrandColors.textSecondary,
    fontSize: 11,
    lineHeight: 16,
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: BrandColors.textSecondary,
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
    backgroundColor: 'rgba(19, 35, 56, 0.8)',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  catName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  catAmharic: {
    color: BrandColors.gold,
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 6,
  },
  catCount: {
    color: BrandColors.textMuted,
    fontSize: 10,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(200, 169, 110, 0.08)',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(200, 169, 110, 0.2)',
    gap: 10,
  },
  infoText: {
    color: BrandColors.textSecondary,
    fontSize: 11,
    flex: 1,
    lineHeight: 16,
  },
});
