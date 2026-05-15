import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { Colors, Typography, Spacing, Shadows } from '../core/constants';

interface Props {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'solid' | 'outline';
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export default function OrangeButton({
  label,
  onPress,
  loading = false,
  disabled = false,
  variant = 'solid',
  style,
  accessibilityLabel,
}: Props) {
  const isSolid = variant === 'solid';
  return (
    <TouchableOpacity
      style={[
        styles.btn,
        isSolid ? styles.solid : styles.outline,
        (disabled || loading) && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      accessibilityLabel={accessibilityLabel ?? label}
    >
      {loading ? (
        <ActivityIndicator color={isSolid ? Colors.white : Colors.orange500} size="small" />
      ) : (
        <Text style={[styles.label, !isSolid && styles.labelOutline]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: 12,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.orange,
  },
  solid: {
    backgroundColor: Colors.orange500,
  },
  outline: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.orange500,
    shadowOpacity: 0,
    elevation: 0,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    color: Colors.white,
    fontSize: Typography.base,
    fontFamily: Typography.bold,
  },
  labelOutline: {
    color: Colors.orange500,
  },
});
