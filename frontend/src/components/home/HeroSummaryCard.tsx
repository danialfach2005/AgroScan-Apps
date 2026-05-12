import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnimatedNumber from '../ui/AnimatedNumber';
import { Colors, Typography, Spacing } from '../../theme';

interface Props {
  totalWeight: number;
  totalBags: number;
  sessionCount: number;
  avgWeight: number;
}

export default function HeroSummaryCard({ totalWeight, totalBags, sessionCount, avgWeight }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.main}>
        <Text style={styles.mainLabel}>Total berat sesi ini</Text>
        <View style={styles.mainRow}>
          <AnimatedNumber
            value={totalWeight}
            style={styles.mainVal}
            formatFn={(n) => n.toLocaleString('id-ID', { minimumFractionDigits: 1 })}
          />
          <Text style={styles.mainUnit}> kg</Text>
        </View>
        <Text style={styles.mainSub}>{totalBags} karung ditimbang</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.miniRow}>
        <View style={styles.miniStat}>
          <Text style={styles.miniLabel}>Sesi hari ini</Text>
          <Text style={styles.miniVal}>{sessionCount}</Text>
        </View>
        <View style={styles.miniDivider} />
        <View style={styles.miniStat}>
          <Text style={styles.miniLabel}>Rata-rata/karung</Text>
          <Text style={styles.miniVal}>{avgWeight.toFixed(1)} kg</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    overflow: 'hidden',
  },
  main: {
    padding: Spacing.lg,
  },
  mainLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: Typography.xs,
    fontFamily: Typography.medium,
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  mainVal: {
    color: Colors.white,
    fontSize: Typography['4xl'],
    fontFamily: Typography.extraBold,
    lineHeight: Typography['4xl'] * 1.1,
  },
  mainUnit: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: Typography.xl,
    fontFamily: Typography.medium,
  },
  mainSub: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: Typography.sm,
    fontFamily: Typography.regular,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  miniRow: {
    flexDirection: 'row',
  },
  miniStat: {
    flex: 1,
    padding: Spacing.md,
  },
  miniDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  miniLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    marginBottom: 3,
  },
  miniVal: {
    color: Colors.white,
    fontSize: Typography.xl,
    fontFamily: Typography.bold,
  },
});
