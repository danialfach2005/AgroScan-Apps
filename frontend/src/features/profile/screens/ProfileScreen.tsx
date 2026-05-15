import React, { useCallback, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar, ScrollView,
  ActivityIndicator, Alert,
} from 'react-native';
import { Colors, Typography, Spacing, Shadows } from '../../../core/constants';
import { useAuthStore } from '../../../store/authStore';
import { useUIStore } from '../../../store/uiStore';
import { userApi } from '../../../services/api/userApi';

export default function ProfileScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const { user, logout } = useAuthStore();
  const showToast = useUIStore((s) => s.showToast);

  const [fullName, setFullName] = useState(user?.full_name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const handleSave = useCallback(async () => {
    setSaving(true);
    try {
      await userApi.updateProfile({ full_name: fullName, phone });
      showToast('Profil berhasil diperbarui', 'success');
      setEditing(false);
    } catch {
      showToast('Gagal menyimpan profil', 'error');
    } finally {
      setSaving(false);
    }
  }, [fullName, phone, showToast]);

  const handleLogout = useCallback(() => {
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: () => logout() },
    ]);
  }, [logout]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Kembali</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Profil Saya</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(user?.full_name ?? 'U').charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.nameText}>{user?.full_name ?? 'User'}</Text>
          <Text style={styles.emailText}>{user?.email ?? ''}</Text>
        </View>

        {/* Form */}
        <View style={styles.card}>
          <View style={styles.field}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <TextInput
              style={[styles.input, !editing && styles.inputDisabled]}
              value={fullName}
              onChangeText={setFullName}
              editable={editing}
              placeholder="Nama lengkap"
              placeholderTextColor={Colors.gray400}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, styles.inputDisabled]}
              value={user?.email ?? ''}
              editable={false}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>No. Telepon</Text>
            <TextInput
              style={[styles.input, !editing && styles.inputDisabled]}
              value={phone}
              onChangeText={setPhone}
              editable={editing}
              placeholder="08xxxxxxxxxx"
              placeholderTextColor={Colors.gray400}
              keyboardType="phone-pad"
            />
          </View>

          {editing ? (
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditing(false)}>
                <Text style={styles.cancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveBtn, saving && styles.disabledBtn]}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color={Colors.white} size="small" />
                ) : (
                  <Text style={styles.saveText}>Simpan</Text>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(true)}>
              <Text style={styles.editText}>✏️ Edit Profil</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Bergabung sejak</Text>
          <Text style={styles.infoValue}>
            {user?.created_at
              ? new Date(user.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric', month: 'long', year: 'numeric',
                })
              : '-'}
          </Text>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>🚪 Keluar dari Akun</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.gray50 },
  scroll: { paddingHorizontal: Spacing.lg, paddingBottom: 40 },
  header: { paddingTop: Spacing.lg, marginBottom: Spacing.xl },
  backBtn: { marginBottom: Spacing.sm },
  backText: { fontSize: Typography.sm, fontFamily: Typography.medium, color: Colors.orange500 },
  title: { fontSize: Typography['2xl'], fontFamily: Typography.extraBold, color: Colors.gray900 },
  avatarSection: { alignItems: 'center', marginBottom: Spacing['2xl'] },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.orange500,
    alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md,
    ...Shadows.orange,
  },
  avatarText: { fontSize: Typography['3xl'], fontFamily: Typography.bold, color: Colors.white },
  nameText: { fontSize: Typography.xl, fontFamily: Typography.bold, color: Colors.gray900 },
  emailText: { fontSize: Typography.sm, fontFamily: Typography.regular, color: Colors.gray500, marginTop: 2 },
  card: {
    backgroundColor: Colors.white, borderRadius: 20, padding: Spacing.xl,
    marginBottom: Spacing.lg, ...Shadows.card,
  },
  field: { marginBottom: Spacing.lg },
  label: { fontSize: Typography.sm, fontFamily: Typography.semiBold, color: Colors.gray700, marginBottom: Spacing.xs },
  input: {
    backgroundColor: Colors.gray50, borderWidth: 1, borderColor: Colors.gray200,
    borderRadius: 12, paddingHorizontal: Spacing.lg, paddingVertical: 14,
    fontSize: Typography.base, fontFamily: Typography.regular, color: Colors.gray900,
  },
  inputDisabled: { backgroundColor: Colors.gray100, color: Colors.gray500 },
  actionRow: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.sm },
  cancelBtn: {
    flex: 1, borderRadius: 12, borderWidth: 1, borderColor: Colors.gray300,
    paddingVertical: 14, alignItems: 'center',
  },
  cancelText: { fontSize: Typography.base, fontFamily: Typography.medium, color: Colors.gray600 },
  saveBtn: {
    flex: 1, borderRadius: 12, backgroundColor: Colors.orange500, paddingVertical: 14,
    alignItems: 'center', ...Shadows.orange,
  },
  disabledBtn: { opacity: 0.6 },
  saveText: { fontSize: Typography.base, fontFamily: Typography.bold, color: Colors.white },
  editBtn: {
    borderRadius: 12, borderWidth: 1, borderColor: Colors.orange500,
    paddingVertical: 14, alignItems: 'center', marginTop: Spacing.sm,
  },
  editText: { fontSize: Typography.base, fontFamily: Typography.semiBold, color: Colors.orange500 },
  infoCard: {
    backgroundColor: Colors.white, borderRadius: 16, padding: Spacing.lg,
    flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.xl, ...Shadows.card,
  },
  infoLabel: { fontSize: Typography.sm, fontFamily: Typography.regular, color: Colors.gray500 },
  infoValue: { fontSize: Typography.sm, fontFamily: Typography.semiBold, color: Colors.gray900 },
  logoutBtn: {
    borderRadius: 14, borderWidth: 1, borderColor: Colors.red500,
    paddingVertical: 16, alignItems: 'center',
  },
  logoutText: { fontSize: Typography.base, fontFamily: Typography.semiBold, color: Colors.red500 },
});
