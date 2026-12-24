import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../src/auth/AuthContext';
import { getAuthErrorMessage } from '../../src/auth/errors';
import { isValidEmail } from '../../src/auth/validation';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useLanguage } from '../../src/LanguageContext';
import { colors, radii, spacing, typography } from '../../src/theme';

export default function LoginScreen() {
  const { t } = useLanguage();
  const { login, isConfigured, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) router.replace('/(tabs)/home');
  }, [user]);

  const submit = async () => {
    if (!isValidEmail(email) || password.length === 0) {
      setError(t.invalidEmail);
      return;
    }
    if (!isConfigured) {
      setError(t.supabaseMissing);
      return;
    }

    setBusy(true);
    try {
      await login(email, password);
      router.replace('/(tabs)/home');
    } catch (caught) {
      setError(getAuthErrorMessage(caught, {
        userAlreadyExists: t.authUserExists,
        invalidCredentials: t.authInvalidCredentials,
        emailNotConfirmed: t.authEmailNotConfirmed,
        weakPassword: t.authWeakPassword,
        rateLimited: t.authRateLimited,
        generic: t.authGenericError,
      }));
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={typography.title}>{t.loginTitle}</Text>
        <View style={styles.fields}>
          <Text style={styles.label}>{t.email}</Text>
          <TextInput
            accessibilityLabel={t.email}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
          />
          <Text style={styles.label}>{t.password}</Text>
          <TextInput
            accessibilityLabel={t.password}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <PrimaryButton label={busy ? t.working : t.loginTitle} onPress={submit} disabled={busy} />
          {busy ? <ActivityIndicator accessibilityLabel={t.working} color={colors.primary} /> : null}
          <PrimaryButton
            label={t.forgotPassword}
            variant="secondary"
            onPress={() => router.push('/auth/reset-password')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: spacing.lg, gap: spacing.lg },
  fields: { gap: spacing.sm },
  label: { ...typography.muted },
  input: {
    minHeight: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  error: { color: colors.danger, marginTop: spacing.sm },
});
