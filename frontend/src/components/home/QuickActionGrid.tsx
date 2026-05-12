import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Shadows } from '../../theme';

interface QuickAction {
  id: string;
  label: string;
  sub: string;
  emoji: string;
  primary?: boolean;
  onPress: () => void;
}

interface Props {
  onScan: () => void;
  onManual: () => void;
  onStats: () => void;
  onExport: () => void;
}

export default function QuickActionGrid({ onScan, onManual, onStats, onExport }: Props) {
  const actions: QuickAction[] = [
    { id: 'scan',   label: 'Scan Timbangan', sub: 'Auto-deteksi OCR', emoji: '📷', primary: true, onPress: onScan },
    { id: 'manual', label: 'Catat Manual',   sub: 'Input langsung',   emoji: '✏️', onPress: onManual },
    { id: 'stats',  label: 'Statistik',      sub: 'Tren & analisis',  emoji: '📊', onPress: onStats },
    { id: 'export', label: 'Export',          sub: 'PDF · CSV · WA',  emoji: '📤', onPress: onExport },
  ];

  return (
    <View style={styles.grid}>
      {actions.map((a) => (
        <TouchableOpacity
          key={a.id}
          style={[styles.btn, a.primary && styles.btnPrimary]}
          onPress={a.onPress}
          activeOpacity={0.8}
          accessibilityLabel={a.label}
        >
          <View style={[styles.iconWrap, a.primary && styles.iconWrapPrimary]}>
            <Text style={styles.icon}>{a.emoji}</Text>
          </View>
          <Text style={[styles.label, a.primary && styles.labelPrimary]}>{a.label}</Text>
          <Text style={[styles.sub, a.primary && styles.subPrimary]}>{a.sub}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  btn: {
    width: '48.5%',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.md,
    ...Shadows.card,
  },
  btnPrimary: {
    backgroundColor: Colors.orange500,
    ...Shadows.orange,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.orange50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  iconWrapPrimary: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  icon: {
    fontSize: 18,
  },
  label: {
    fontSize: Typography.sm,
    fontFamily: Typography.semiBold,
    color: Colors.gray900,
  },
  labelPrimary: {
    color: Colors.white,
  },
  sub: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginTop: 2,
  },
  subPrimary: {
    color: 'rgba(255,255,255,0.75)',
  },
});
