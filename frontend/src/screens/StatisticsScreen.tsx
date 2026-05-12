import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, SafeAreaView, StatusBar, Dimensions,
} from 'react-native';
import { Colors, Typography, Spacing, Shadows } from '../theme';
import WeightTrendChart from '../components/charts/WeightTrendChart';
import EmptyState from '../components/ui/EmptyState';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COMMODITY_COLORS: Record<string, string> = {
  'Cabai Merah': '#EF4444',
  'Ayam':        '#F97316',
  'Jagung':      '#EAB308',
  'Kambing':     '#22C55E',
  'Sapi':        '#8B5CF6',
  'Domba':       '#3B82F6',
};

const MOCK_COMMODITY_DATA = [
  { komoditas: 'Cabai Merah', total_kg: 3142 },
  { komoditas: 'Jagung',      total_kg: 2300 },
  { komoditas: 'Ayam',        total_kg: 1850 },
  { komoditas: 'Kambing',     total_kg: 980  },
  { komoditas: 'Sapi',        total_kg: 650  },
];

function CommodityBarChart({ data }: { data: typeof MOCK_COMMODITY_DATA }) {
  const maxVal = Math.max(...data.map((d) => d.total_kg));
  const chartWidth = SCREEN_WIDTH - Spacing.lg * 2 - 32;

  return (
    <View style={styles.barChart}>
      {data.map((item, i) => {
        const barW = Math.max(8, (item.total_kg / maxVal) * (chartWidth - 100));
        const color = COMMODITY_COLORS[item.komoditas] ?? Colors.orange500;
        return (
          <View key={i} style={styles.barRow}>
            <Text style={styles.barLabel}>{item.komoditas}</Text>
            <View style={[styles.barFill, { width: barW, backgroundColor: color }]} />
            <Text style={styles.barVal}>{(item.total_kg / 1000).toFixed(1)}t</Text>
          </View>
        );
      })}
    </View>
  );
}

function MetricCard({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <View style={[styles.metricCard, Shadows.card]}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={[styles.metricValue, color ? { color } : {}]}>{value}</Text>
      {sub && <Text style={styles.metricSub}>{sub}</Text>}
    </View>
  );
}

export default function StatisticsScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.orange500} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn} accessibilityLabel="Kembali">
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Statistik & Tren</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Metric summary row */}
        <View style={styles.metricsRow}>
          <MetricCard label="Total bulan ini" value="3.142 kg" color={Colors.orange500} />
          <MetricCard label="Sesi minggu ini" value="12 sesi" />
        </View>
        <View style={styles.metricsRow}>
          <MetricCard label="Rata-rata/sesi" value="261 kg" sub="per sesi" />
          <MetricCard label="Komoditas aktif" value="5 jenis" />
        </View>

        {/* Trend chart */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tren berat harian</Text>
        </View>
        <WeightTrendChart />

        {/* Commodity breakdown */}
        <View style={[styles.sectionHeader, { marginTop: Spacing.lg }]}>
          <Text style={styles.sectionTitle}>Komoditas terbanyak</Text>
        </View>
        <View style={[styles.card, Shadows.card]}>
          <CommodityBarChart data={MOCK_COMMODITY_DATA} />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.orange500,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.orange500,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: Colors.white, fontSize: 18, fontFamily: 'System' },
  headerTitle: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontFamily: Typography.bold,
  },
  scroll: {
    backgroundColor: Colors.gray100,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: Spacing.md,
  },
  metricLabel: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: Typography.xl,
    fontFamily: Typography.bold,
    color: Colors.gray900,
  },
  metricSub: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray400,
    marginTop: 2,
  },
  sectionHeader: {
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.base,
    fontFamily: Typography.semiBold,
    color: Colors.gray900,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.md,
  },
  barChart: {
    gap: Spacing.sm,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  barLabel: {
    width: 90,
    fontSize: Typography.xs,
    fontFamily: Typography.medium,
    color: Colors.gray700,
  },
  barFill: {
    height: 20,
    borderRadius: 6,
  },
  barVal: {
    fontSize: Typography.xs,
    fontFamily: Typography.medium,
    color: Colors.gray500,
    marginLeft: 4,
  },
});
