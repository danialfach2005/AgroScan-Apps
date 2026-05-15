import React, { useCallback, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, RefreshControl, SafeAreaView,
  StatusBar, Modal,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { MainTabParamList } from '../../../navigation/types';
import { Colors, Typography, Spacing, Shadows } from '../../../core/constants';
import HeroSummaryCard from '../components/HeroSummaryCard';
import QuickActionGrid from '../components/QuickActionGrid';
import WeightTrendChart from '../components/WeightTrendChart';
import RecentWeighList from '../components/RecentWeighList';
import ExportBottomSheet from '../../export/components/ExportBottomSheet';
import { useWeighStore } from '../../../store/weighStore';
import { useAuthStore } from '../../../store/authStore';

type Props = {
  navigation: NativeStackNavigationProp<MainTabParamList, 'Home'>;
};

const MOCK_EXPORT_SESSION = {
  farmerName: 'Pak Budi',
  commodity: 'Cabai Merah',
  pricePerKg: 35000,
  date: new Date().toISOString().split('T')[0],
  records: [
    { index: 1, weight: 15.75, source: 'scan', note: '', timestamp: new Date().toISOString() },
    { index: 2, weight: 2.35, source: 'scan', note: '', timestamp: new Date().toISOString() },
    { index: 3, weight: 22.1, source: 'manual', note: 'bagus', timestamp: new Date().toISOString() },
  ],
  totalWeight: 40.2,
  totalBags: 3,
};

export default function HomeScreen({ navigation }: Props) {
  const [refreshing, setRefreshing] = useState(false);
  const [exportVisible, setExportVisible] = useState(false);
  const { stats, records, fetchStats, fetchRecords } = useWeighStore();
  const user = useAuthStore((s) => s.user);

  useFocusEffect(
    useCallback(() => {
      fetchStats();
      fetchRecords(1);
    }, [fetchStats, fetchRecords]),
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([fetchStats(), fetchRecords(1)]);
    setRefreshing(false);
  }, [fetchStats, fetchRecords]);

  const hour = new Date().getHours();
  const greeting =
    hour < 11 ? 'Selamat pagi' :
    hour < 15 ? 'Selamat siang' :
    hour < 18 ? 'Selamat sore' : 'Selamat malam';

  const totalWeight = stats?.total_weight ?? 0;
  const totalRecords = stats?.total_records ?? 0;
  const sessionCount = stats?.session_count ?? 0;
  const avgWeight = stats?.avg_per_record ?? 0;
  const growthPercent = stats?.growth_percent ?? 0;

  // Transform records for RecentWeighList
  const recentRecords = records.slice(0, 5).map((r, idx) => ({
    id: r.id,
    animalName: `Record ${idx + 1}`,
    commodity: r.weight_source,
    weight: r.weight_kg,
    source: r.weight_source as 'scan' | 'manual',
    timestamp: r.weighed_at,
    deltaWeight: 0,
  }));

  // Transform weekly data for chart
  const weeklyData = {
    '7D': (stats?.weekly_data ?? []).map((d) => ({
      x: d.label,
      y: d.total_weight,
      date: d.date,
    })),
    '1M': [] as { x: string; y: number; date: string }[],
    '3M': [] as { x: string; y: number; date: string }[],
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.orange500} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.white}
            colors={[Colors.orange500]}
          />
        }
      >
        {/* ORANGE HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>{greeting},</Text>
              <Text style={styles.greetingName}>
                {user?.full_name ?? 'Petani'} 👋
              </Text>
            </View>
            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() => navigation.navigate('Profile')}
              accessibilityLabel="Profil"
            >
              <Text style={{ fontSize: 18 }}>👤</Text>
            </TouchableOpacity>
          </View>

          <HeroSummaryCard
            totalWeight={totalWeight}
            totalBags={totalRecords}
            sessionCount={sessionCount}
            avgWeight={avgWeight}
          />
        </View>

        {/* CONTENT AREA */}
        <View style={styles.content}>
          <QuickActionGrid
            onScan={() => navigation.navigate('CameraScan')}
            onManual={() => {}}
            onStats={() => {}}
            onExport={() => setExportVisible(true)}
          />

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Tren berat harian</Text>
            <View style={styles.growthBadge}>
              <Text style={styles.growthText}>
                {growthPercent >= 0 ? '+' : ''}{growthPercent.toFixed(1)}%
              </Text>
            </View>
          </View>

          <WeightTrendChart data={weeklyData} />

          <View style={[styles.sectionHeader, { marginTop: Spacing.lg }]}>
            <Text style={styles.sectionTitle}>Riwayat timbangan</Text>
            <TouchableOpacity onPress={() => {}} accessibilityLabel="Lihat semua riwayat">
              <Text style={styles.seeAll}>Lihat semua →</Text>
            </TouchableOpacity>
          </View>

          <RecentWeighList
            records={recentRecords}
            onItemPress={() => {}}
            onAddFirst={() => navigation.navigate('CameraScan')}
          />
        </View>
      </ScrollView>

      {/* Export Modal */}
      <Modal
        visible={exportVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setExportVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setExportVisible(false)}
        />
        <ExportBottomSheet
          session={MOCK_EXPORT_SESSION}
          onClose={() => setExportVisible(false)}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.orange500 },
  header: {
    backgroundColor: Colors.orange500,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing['2xl'],
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  greeting: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: Typography.sm,
    fontFamily: Typography.regular,
  },
  greetingName: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontFamily: Typography.bold,
    marginTop: 2,
  },
  profileBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    backgroundColor: Colors.gray100,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: 40,
    minHeight: 400,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.base,
    fontFamily: Typography.semiBold,
    color: Colors.gray900,
  },
  seeAll: {
    fontSize: Typography.sm,
    color: Colors.orange500,
    fontFamily: Typography.medium,
  },
  growthBadge: {
    backgroundColor: Colors.green100,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  growthText: {
    color: '#166534',
    fontSize: Typography.xs,
    fontFamily: Typography.bold,
  },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
});
