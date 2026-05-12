import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  StatusBar, TouchableOpacity, Modal, ScrollView,
} from 'react-native';
import ExportBottomSheet from '../components/export/ExportBottomSheet';
import { Colors, Typography, Spacing, Shadows } from '../theme';

const MOCK_SESSIONS = [
  {
    farmerName: 'Pak Budi',
    commodity: 'Cabai Merah',
    pricePerKg: 35000,
    date: new Date().toISOString().split('T')[0],
    records: [
      { index: 1, weight: 15.75, source: 'scan',   note: '', timestamp: new Date().toISOString() },
      { index: 2, weight: 22.10, source: 'manual', note: '', timestamp: new Date().toISOString() },
      { index: 3, weight: 11.50, source: 'scan',   note: 'kecil', timestamp: new Date().toISOString() },
    ],
    totalWeight: 49.35,
    totalBags: 3,
  },
  {
    farmerName: 'Bu Sari',
    commodity: 'Jagung',
    pricePerKg: 5500,
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    records: [
      { index: 1, weight: 45.0, source: 'manual', note: '', timestamp: new Date().toISOString() },
      { index: 2, weight: 50.5, source: 'scan',   note: '', timestamp: new Date().toISOString() },
    ],
    totalWeight: 95.5,
    totalBags: 2,
  },
];

type Session = typeof MOCK_SESSIONS[0];

function SessionCard({ session, onExport }: { session: Session; onExport: () => void }) {
  const totalValue = session.totalWeight * session.pricePerKg;
  return (
    <View style={[styles.sessionCard, Shadows.card]}>
      <View style={styles.sessionTop}>
        <View>
          <Text style={styles.sessionName}>{session.farmerName}</Text>
          <Text style={styles.sessionMeta}>
            {session.commodity} · {session.date}
          </Text>
        </View>
        <View style={styles.sessionBadge}>
          <Text style={styles.sessionBadgeText}>{session.totalBags} krg</Text>
        </View>
      </View>
      <View style={styles.sessionStats}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Total Berat</Text>
          <Text style={styles.statValue}>{session.totalWeight.toFixed(2)} kg</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Total Nilai</Text>
          <Text style={[styles.statValue, { color: Colors.orange500 }]}>
            Rp {totalValue.toLocaleString('id-ID')}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.exportBtn} onPress={onExport} activeOpacity={0.8}>
        <Text style={styles.exportBtnText}>📤 Export Laporan</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function ExportScreen({ navigation }: any) {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.orange500} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn} accessibilityLabel="Kembali">
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Export Laporan</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageSubtitle}>
          Pilih sesi untuk diekspor sebagai PDF, CSV, atau dikirim via WhatsApp.
        </Text>

        {MOCK_SESSIONS.map((session, i) => (
          <SessionCard
            key={i}
            session={session}
            onExport={() => setSelectedSession(session)}
          />
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>

      <Modal
        visible={!!selectedSession}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedSession(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSelectedSession(null)}
        />
        {selectedSession && (
          <ExportBottomSheet
            session={selectedSession}
            onClose={() => setSelectedSession(null)}
          />
        )}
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
  backIcon: { color: Colors.white, fontSize: 18 },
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
  pageSubtitle: {
    fontSize: Typography.sm,
    fontFamily: Typography.regular,
    color: Colors.gray600,
    marginBottom: Spacing.lg,
    lineHeight: 20,
  },
  sessionCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  sessionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  sessionName: {
    fontSize: Typography.base,
    fontFamily: Typography.semiBold,
    color: Colors.gray900,
  },
  sessionMeta: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginTop: 2,
  },
  sessionBadge: {
    backgroundColor: Colors.orange50,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  sessionBadgeText: {
    fontSize: Typography.xs,
    fontFamily: Typography.semiBold,
    color: Colors.orange600,
  },
  sessionStats: {
    flexDirection: 'row',
    backgroundColor: Colors.gray50,
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, backgroundColor: Colors.gray200 },
  statLabel: {
    fontSize: Typography.xs,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginBottom: 4,
  },
  statValue: {
    fontSize: Typography.base,
    fontFamily: Typography.bold,
    color: Colors.gray900,
  },
  exportBtn: {
    backgroundColor: Colors.orange500,
    borderRadius: 12,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.orange,
  },
  exportBtnText: {
    color: Colors.white,
    fontSize: Typography.base,
    fontFamily: Typography.bold,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
});
