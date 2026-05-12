import React, { useCallback, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, RefreshControl, SafeAreaView,
  StatusBar, Modal,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Typography, Spacing, Shadows } from '../theme';
import HeroSummaryCard from '../components/home/HeroSummaryCard';
import QuickActionGrid from '../components/home/QuickActionGrid';
import WeightTrendChart from '../components/charts/WeightTrendChart';
import RecentWeighList from '../components/home/RecentWeighList';
import ExportBottomSheet from '../components/export/ExportBottomSheet';
import { useSessionData } from '../hooks/useSessionData';
import { useWeighHistory } from '../hooks/useWeighHistory';

const MOCK_EXPORT_SESSION = {
  farmerName: 'Pak Budi',
  commodity: 'Cabai Merah',
  pricePerKg: 35000,
  date: new Date().toISOString().split('T')[0],
  records: [
    { index: 1, weight: 15.75, source: 'scan',   note: '',   timestamp: new Date().toISOString() },
    { index: 2, weight: 2.35,  source: 'scan',   note: '',   timestamp: new Date().toISOString() },
    { index: 3, weight: 22.1,  source: 'manual', note: 'bagus', timestamp: new Date().toISOString() },
  ],
  totalWeight: 40.2,
  totalBags: 3,
};

export default function HomeScreen({ navigation }: any) {
  const [refreshing, setRefreshing] = useState(false);
  const [exportVisible, setExportVisible] = useState(false);
  const { activeSession, todaySummary, refresh: refreshSession } = useSessionData();
  const { records: recentRecords, refresh: refreshHistory } = useWeighHistory({ limit: 5 });

  useFocusEffect(
    useCallback(() => {
      refreshSession();
      refreshHistory();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refreshSession(), refreshHistory()]);
    setRefreshing(false);
  };

  const hour = new Date().getHours();
  const greeting =
    hour < 11 ? 'Selamat pagi' :
    hour < 15 ? 'Selamat siang' :
    hour < 18 ? 'Selamat sore' : 'Selamat malam';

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
                {activeSession?.farmerName ?? 'Petani'} 👋
              </Text>
            </View>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => {}}
              accessibilityLabel="Notifikasi"
            >
              <Text style={{ fontSize: 18 }}>🔔</Text>
            </TouchableOpacity>
          </View>

          {activeSession && (
            <View style={styles.sessionBadge}>
              <Text style={styles.sessionBadgeText}>
                🌿 Sesi: {activeSession.commodity} · {activeSession.farmerName}
              </Text>
            </View>
          )}

          <HeroSummaryCard
            totalWeight={todaySummary.totalWeight}
            totalBags={todaySummary.totalBags}
            sessionCount={todaySummary.sessionCount}
            avgWeight={todaySummary.avgPerBag}
          />
        </View>

        {/* CONTENT AREA */}
        <View style={styles.content}>
          <QuickActionGrid
            onScan={() => navigation?.navigate('CameraScan')}
            onManual={() => {}}
            onStats={() => {}}
            onExport={() => setExportVisible(true)}
          />

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Tren berat harian</Text>
            <View style={styles.growthBadge}>
              <Text style={styles.growthText}>
                +{(todaySummary.growthPercent ?? 0).toFixed(1)}%
              </Text>
            </View>
          </View>

          <WeightTrendChart data={todaySummary.weeklyData} />

          <View style={[styles.sectionHeader, { marginTop: Spacing.lg }]}>
            <Text style={styles.sectionTitle}>Riwayat timbangan</Text>
            <TouchableOpacity onPress={() => {}} accessibilityLabel="Lihat semua riwayat">
              <Text style={styles.seeAll}>Lihat semua →</Text>
            </TouchableOpacity>
          </View>

          <RecentWeighList
            records={recentRecords}
            onItemPress={(id) => {}}
            onAddFirst={() => navigation?.navigate('CameraScan')}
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
  safe: {
    flex: 1,
    backgroundColor: Colors.orange500,
  },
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
  notifBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginBottom: Spacing.md,
  },
  sessionBadgeText: {
    color: Colors.white,
    fontSize: Typography.xs,
    fontFamily: Typography.medium,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
});
