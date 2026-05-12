import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Colors, Typography, Spacing, Shadows } from '../../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - Spacing.lg * 2 - 28;

type Period = '7D' | '1M' | '3M';

interface DataPoint {
  x: string;
  y: number;
  date: string;
}

interface Props {
  data?: Record<Period, DataPoint[]>;
  onPeriodChange?: (period: Period) => void;
}

const PERIODS: { key: Period; label: string }[] = [
  { key: '7D', label: '7 Hari' },
  { key: '1M', label: '1 Bulan' },
  { key: '3M', label: '3 Bulan' },
];

const DUMMY_DATA: Record<Period, DataPoint[]> = {
  '7D': [
    { x: 'Sen', y: 2800, date: '2024-01-15' },
    { x: 'Sel', y: 3050, date: '2024-01-16' },
    { x: 'Rab', y: 2950, date: '2024-01-17' },
    { x: 'Kam', y: 3100, date: '2024-01-18' },
    { x: 'Jum', y: 3000, date: '2024-01-19' },
    { x: 'Sab', y: 3142, date: '2024-01-20' },
    { x: 'Min', y: 3200, date: '2024-01-21' },
  ],
  '1M': [
    { x: '1',  y: 2400, date: '2024-01-01' },
    { x: '5',  y: 2600, date: '2024-01-05' },
    { x: '10', y: 2700, date: '2024-01-10' },
    { x: '15', y: 2900, date: '2024-01-15' },
    { x: '20', y: 3000, date: '2024-01-20' },
    { x: '25', y: 3100, date: '2024-01-25' },
    { x: '30', y: 3142, date: '2024-01-30' },
  ],
  '3M': [
    { x: 'Nov', y: 2200, date: '2023-11-01' },
    { x: 'Des', y: 2700, date: '2023-12-01' },
    { x: 'Jan', y: 3142, date: '2024-01-01' },
  ],
};

function SimpleBarChart({ data, width }: { data: DataPoint[]; width: number }) {
  const yValues = data.map((d) => d.y);
  const yMax = Math.max(...yValues);
  const barWidth = Math.floor((width - 40) / data.length) - 6;
  const maxBarHeight = 100;

  return (
    <View style={{ width, height: maxBarHeight + 30, flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 8 }}>
      {data.map((point, i) => {
        const barH = Math.max(4, (point.y / yMax) * maxBarHeight);
        return (
          <View key={i} style={{ flex: 1, alignItems: 'center' }}>
            <View
              style={{
                width: barWidth,
                height: barH,
                backgroundColor: Colors.orange500,
                borderRadius: 4,
                opacity: i === data.length - 1 ? 1 : 0.45 + (i / data.length) * 0.55,
              }}
            />
            <Text style={{ fontSize: 9, color: Colors.gray400, marginTop: 4 }}>{point.x}</Text>
          </View>
        );
      })}
    </View>
  );
}

export default function WeightTrendChart({ data = DUMMY_DATA, onPeriodChange }: Props) {
  const [period, setPeriod] = useState<Period>('7D');
  const chartData = data[period] ?? [];
  const yValues = chartData.map((d) => d.y);
  const trend =
    yValues.length > 1
      ? (((yValues[yValues.length - 1] - yValues[0]) / yValues[0]) * 100).toFixed(1)
      : '0.0';
  const isPositive = parseFloat(trend) >= 0;

  const handlePeriod = (p: Period) => {
    setPeriod(p);
    onPeriodChange?.(p);
  };

  return (
    <View style={styles.card}>
      <View style={styles.filterRow}>
        {PERIODS.map((p) => (
          <TouchableOpacity
            key={p.key}
            style={[styles.chip, period === p.key && styles.chipActive]}
            onPress={() => handlePeriod(p.key)}
            accessibilityLabel={`Filter ${p.label}`}
            accessibilityState={{ selected: period === p.key }}
          >
            <Text style={[styles.chipText, period === p.key && styles.chipTextActive]}>
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}

        <View style={[styles.trendBadge, isPositive ? styles.trendPos : styles.trendNeg]}>
          <Text style={[styles.trendText, isPositive ? styles.trendTextPos : styles.trendTextNeg]}>
            {isPositive ? '+' : ''}{trend}%
          </Text>
        </View>
      </View>

      <SimpleBarChart data={chartData} width={CHART_WIDTH} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Data diperbarui setiap sesi selesai</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.card,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.gray200,
    backgroundColor: Colors.white,
  },
  chipActive: {
    backgroundColor: Colors.orange500,
    borderColor: Colors.orange500,
  },
  chipText: {
    fontSize: Typography.xs,
    fontFamily: Typography.medium,
    color: Colors.gray500,
  },
  chipTextActive: {
    color: Colors.white,
  },
  trendBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  trendPos: { backgroundColor: Colors.green100 },
  trendNeg: { backgroundColor: Colors.red100 },
  trendText: { fontSize: Typography.xs, fontFamily: Typography.bold },
  trendTextPos: { color: '#166534' },
  trendTextNeg: { color: '#991B1B' },
  footer: {
    alignItems: 'center',
    paddingTop: 6,
  },
  footerText: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray400,
  },
});
