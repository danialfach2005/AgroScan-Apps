import React, { useState, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar, KeyboardAvoidingView,
  Platform, ScrollView, ActivityIndicator,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../../navigation/types';
import { useAuthStore } from '../../../store/authStore';
import { useUIStore } from '../../../store/uiStore';
import { Colors, Typography, Spacing } from '../../../core/constants';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoading, error, clearError } = useAuthStore();
  const showToast = useUIStore((s) => s.showToast);

  const handleLogin = useCallback(async () => {
    if (!email.trim() || !password.trim()) {
      showToast('Masukkan email dan password', 'warning');
      return;
    }
    try {
      await login({ email: email.trim(), password });
      showToast('Login berhasil! 🎉', 'success');
    } catch {
      showToast('Email atau password salah', 'error');
    }
  }, [email, password, login, showToast]);

  const handleGoToRegister = useCallback(() => {
    clearError();
    navigation.navigate('Register');
  }, [clearError, navigation]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.logo}>🌿</Text>
            <Text style={styles.title}>AgroScan</Text>
            <Text style={styles.subtitle}>
              Timbang sekali, catat otomatis
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.formTitle}>Masuk ke Akun</Text>

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>⚠️ {error}</Text>
              </View>
            ) : null}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="email@contoh.com"
                placeholderTextColor={Colors.gray400}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordRow}>
                <TextInput
                  style={[styles.input, styles.passwordInput]}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Minimal 8 karakter"
                  placeholderTextColor={Colors.gray400}
                  secureTextEntry={!showPassword}
                  editable={!isLoading}
                />
                <TouchableOpacity
                  style={styles.eyeBtn}
                  onPress={() => setShowPassword((p) => !p)}
                >
                  <Text style={styles.eyeText}>
                    {showPassword ? '🙈' : '👁️'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.primaryBtn, isLoading && styles.disabledBtn]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color={Colors.white} />
              ) : (
                <Text style={styles.primaryBtnText}>Masuk</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Belum punya akun? </Text>
            <TouchableOpacity onPress={handleGoToRegister}>
              <Text style={styles.footerLink}>Daftar Sekarang</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing['3xl'],
  },
  header: { alignItems: 'center', marginBottom: 40 },
  logo: { fontSize: 56, marginBottom: Spacing.sm },
  title: {
    fontSize: Typography['3xl'],
    fontFamily: Typography.extraBold,
    color: Colors.orange500,
  },
  subtitle: {
    fontSize: Typography.sm,
    fontFamily: Typography.regular,
    color: Colors.gray500,
    marginTop: Spacing.xs,
  },
  form: {
    backgroundColor: Colors.gray50,
    borderRadius: 20,
    padding: Spacing['2xl'],
    marginBottom: Spacing['2xl'],
  },
  formTitle: {
    fontSize: Typography.xl,
    fontFamily: Typography.bold,
    color: Colors.gray900,
    marginBottom: Spacing.xl,
  },
  errorBox: {
    backgroundColor: Colors.red100,
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  errorText: {
    color: Colors.red500,
    fontSize: Typography.sm,
    fontFamily: Typography.medium,
  },
  inputGroup: { marginBottom: Spacing.lg },
  label: {
    fontSize: Typography.sm,
    fontFamily: Typography.semiBold,
    color: Colors.gray700,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray200,
    borderRadius: 12,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    fontSize: Typography.base,
    fontFamily: Typography.regular,
    color: Colors.gray900,
  },
  passwordRow: { position: 'relative' },
  passwordInput: { paddingRight: 50 },
  eyeBtn: {
    position: 'absolute',
    right: 14,
    top: 14,
  },
  eyeText: { fontSize: 18 },
  primaryBtn: {
    backgroundColor: Colors.orange500,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: Spacing.sm,
    shadowColor: Colors.orange500,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  disabledBtn: { opacity: 0.6 },
  primaryBtnText: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontFamily: Typography.bold,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: Typography.sm,
    fontFamily: Typography.regular,
    color: Colors.gray500,
  },
  footerLink: {
    fontSize: Typography.sm,
    fontFamily: Typography.bold,
    color: Colors.orange500,
  },
});
