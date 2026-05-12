import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '../../theme';

interface Props {
  title?: string;
  description?: string;
  emoji?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title = 'Belum ada data',
  description = 'Data akan muncul setelah Anda menambahkan catatan pertama.',
  emoji = '📭',
  actionLabel,
  onAction,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onAction && (
        <TouchableOpacity style={styles.btn} onPress={onAction} activeOpacity={0.8}>
          <Text style={styles.btnText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
    paddingHorizontal: Spacing['2xl'],
  },
  emoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: Typography.lg,
    fontFamily: Typography.bold,
    color: Colors.gray700,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: Typography.sm,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    textAlign: 'center',
    lineHeight: 20,
  },
  btn: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.orange500,
    borderRadius: 12,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  btnText: {
    color: Colors.white,
    fontSize: Typography.base,
    fontFamily: Typography.semiBold,
  },
});
