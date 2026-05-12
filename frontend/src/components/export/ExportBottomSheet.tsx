import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, ScrollView,
} from 'react-native';
import { generateSessionPDF, sharePDF } from '../../utils/generatePDF';
import { generateCSV } from '../../utils/generateCSV';
import { buildWANota } from '../../utils/buildWAMessage';
import { shareToWhatsApp } from '../../utils/shareWhatsApp';
import { Colors, Typography, Spacing } from '../../theme';

interface SessionData {
  farmerName: string;
  commodity: string;
  pricePerKg: number;
  date: string;
  records: { index: number; weight: number; source?: string; note?: string; timestamp?: string }[];
  totalWeight: number;
  totalBags: number;
}

interface Props {
  session: SessionData;
  onClose: () => void;
}

type ExportState = 'idle' | 'loading' | 'done' | 'error';

export default function ExportBottomSheet({ session, onClose }: Props) {
  const [pdfState, setPdfState] = useState<ExportState>('idle');
  const [csvState, setCsvState] = useState<ExportState>('idle');
  const [waState, setWaState] = useState<ExportState>('idle');

  const handlePDF = async () => {
    try {
      setPdfState('loading');
      const uri = await generateSessionPDF(session);
      const safeFilename = session.farmerName.replace(/\s+/g, '_');
      await sharePDF(uri, `nota_${safeFilename}_${session.date}`);
      setPdfState('done');
    } catch {
      setPdfState('error');
      Alert.alert('Gagal', 'Tidak bisa membuat PDF. Coba lagi.');
    }
  };

  const handleCSV = async () => {
    try {
      setCsvState('loading');
      await generateCSV(session);
      setCsvState('done');
    } catch {
      setCsvState('error');
      Alert.alert('Gagal', 'Tidak bisa membuat CSV.');
    }
  };

  const handleWA = async () => {
    try {
      setWaState('loading');
      const message = buildWANota(session);
      await shareToWhatsApp(message);
      setWaState('done');
    } catch {
      setWaState('error');
      Alert.alert('Gagal', 'Tidak bisa membuka WhatsApp.');
    }
  };

  const exportOptions = [
    {
      id: 'pdf',
      label: 'Export PDF',
      sub: 'Laporan siap cetak',
      emoji: '📄',
      color: Colors.red500,
      bg: Colors.red100,
      state: pdfState,
      onPress: handlePDF,
    },
    {
      id: 'csv',
      label: 'Export CSV / Excel',
      sub: 'Buka di spreadsheet',
      emoji: '📊',
      color: Colors.green500,
      bg: Colors.green100,
      state: csvState,
      onPress: handleCSV,
    },
    {
      id: 'wa',
      label: 'Kirim via WhatsApp',
      sub: 'Nota otomatis ke supplier',
      emoji: '💬',
      color: '#25D366',
      bg: Colors.green100,
      state: waState,
      onPress: handleWA,
    },
  ];

  return (
    <View style={styles.sheet}>
      <View style={styles.handle} />
      <Text style={styles.title}>Export Laporan</Text>
      <Text style={styles.sub}>
        {session.totalBags} karung · {session.totalWeight.toFixed(1)} kg · {session.farmerName}
      </Text>

      <ScrollView style={styles.options} showsVerticalScrollIndicator={false}>
        {exportOptions.map((opt) => (
          <TouchableOpacity
            key={opt.id}
            style={styles.optionBtn}
            onPress={opt.onPress}
            disabled={opt.state === 'loading'}
            activeOpacity={0.8}
            accessibilityLabel={opt.label}
          >
            <View style={[styles.optIcon, { backgroundColor: opt.bg }]}>
              {opt.state === 'loading' ? (
                <ActivityIndicator color={opt.color} size="small" />
              ) : (
                <Text style={{ fontSize: 22 }}>
                  {opt.state === 'done' ? '✅' : opt.state === 'error' ? '❌' : opt.emoji}
                </Text>
              )}
            </View>
            <View style={styles.optText}>
              <Text style={styles.optLabel}>{opt.label}</Text>
              <Text style={styles.optSub}>{opt.sub}</Text>
            </View>
            <Text style={{ color: opt.color, fontSize: 20 }}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.cancelBtn} onPress={onClose} accessibilityLabel="Tutup">
        <Text style={styles.cancelText}>Tutup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: Spacing.lg,
    paddingBottom: 36,
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: Colors.gray300,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: Typography.xl,
    fontFamily: Typography.bold,
    color: Colors.gray900,
  },
  sub: {
    fontSize: Typography.sm,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginTop: 4,
    marginBottom: Spacing.lg,
  },
  options: {
    flexGrow: 0,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.gray50,
    borderRadius: 14,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  optIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optText: {
    flex: 1,
  },
  optLabel: {
    fontSize: Typography.base,
    fontFamily: Typography.semiBold,
    color: Colors.gray900,
  },
  optSub: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginTop: 2,
  },
  cancelBtn: {
    marginTop: Spacing.md,
    alignItems: 'center',
    padding: Spacing.md,
  },
  cancelText: {
    fontSize: Typography.base,
    fontFamily: Typography.medium,
    color: Colors.gray500,
  },
});
