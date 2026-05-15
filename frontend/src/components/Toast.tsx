import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useUIStore } from '../store/uiStore';
import { Colors, Typography, Spacing } from '../core/constants';

const TOAST_COLORS = {
  success: { bg: Colors.green100, text: '#166534', icon: '✅' },
  error:   { bg: Colors.red100,   text: '#991B1B', icon: '❌' },
  warning: { bg: Colors.yellow100, text: '#854D0E', icon: '⚠️' },
  info:    { bg: Colors.blue100,  text: '#1E40AF', icon: 'ℹ️' },
} as const;

export default function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);
  const dismissToast = useUIStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <View style={styles.container} pointerEvents="box-none">
      {toasts.map((toast) => {
        const config = TOAST_COLORS[toast.type];
        return (
          <View key={toast.id} style={[styles.toast, { backgroundColor: config.bg }]}>
            <Text style={styles.icon}>{config.icon}</Text>
            <Text style={[styles.message, { color: config.text }]} numberOfLines={2}>
              {toast.message}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: Spacing.lg,
    right: Spacing.lg,
    zIndex: 9999,
    gap: Spacing.sm,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  icon: { fontSize: 18 },
  message: {
    flex: 1,
    fontSize: Typography.sm,
    fontFamily: Typography.medium,
  },
});
