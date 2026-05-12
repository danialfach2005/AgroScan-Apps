import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Shadows } from '../../theme';
import EmptyState from '../ui/EmptyState';

const COMMODITY_EMOJI: Record<string, string> = {
  'Cabai Merah': '🌶️',
  'Ayam':        '🐔',
  'Jagung':      '🌽',
  'Kambing':     '🐐',
  'Sapi':        '🐄',
  'Domba':       '🐑',
};

export interface WeighRecord {
  id: string;
  animalName: string;
  commodity: string;
  weight: number;
  source: 'scan' | 'manual';
  timestamp: string;
  deltaWeight?: number;
}

interface Props {
  records: WeighRecord[];
  onItemPress?: (id: string) => void;
  onAddFirst?: () => void;
}

function WeighItem({ item, onPress }: { item: WeighRecord; onPress?: () => void }) {
  const isPositive = (item.deltaWeight ?? 0) >= 0;
  const emoji = COMMODITY_EMOJI[item.commodity] ?? '⚖️';
  const date = new Date(item.timestamp);
  const timeStr = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  return (
    <TouchableOpacity
      style={styles.item}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityLabel={`${item.commodity} ${item.weight} kg`}
    >
      <View style={styles.iconWrap}>
        <Text style={styles.itemEmoji}>{emoji}</Text>
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>{item.commodity}</Text>
        <Text style={styles.itemSub}>{item.animalName} · {timeStr}</Text>
      </View>
      <View style={styles.itemRight}>
        <Text style={styles.itemWeight}>{item.weight.toFixed(2)} kg</Text>
        {item.deltaWeight !== undefined && (
          <Text style={[styles.itemDelta, isPositive ? styles.deltaPos : styles.deltaNeg]}>
            {isPositive ? '+' : ''}{item.deltaWeight.toFixed(2)}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

export default function RecentWeighList({ records, onItemPress, onAddFirst }: Props) {
  if (records.length === 0) {
    return (
      <EmptyState
        emoji="⚖️"
        title="Belum ada timbangan"
        description="Tekan Scan atau Catat Manual untuk mulai merekam berat."
        actionLabel="Mulai Scan"
        onAction={onAddFirst}
      />
    );
  }

  return (
    <View style={styles.container}>
      {records.map((item) => (
        <WeighItem
          key={item.id}
          item={item}
          onPress={() => onItemPress?.(item.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: Spacing.md,
    gap: Spacing.md,
    ...Shadows.card,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.orange50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemEmoji: {
    fontSize: 20,
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: Typography.base,
    fontFamily: Typography.semiBold,
    color: Colors.gray900,
  },
  itemSub: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginTop: 2,
  },
  itemRight: {
    alignItems: 'flex-end',
  },
  itemWeight: {
    fontSize: Typography.base,
    fontFamily: Typography.bold,
    color: Colors.gray900,
  },
  itemDelta: {
    fontSize: Typography.xs,
    fontFamily: Typography.medium,
    marginTop: 2,
  },
  deltaPos: {
    color: Colors.green500,
  },
  deltaNeg: {
    color: Colors.red500,
  },
});
