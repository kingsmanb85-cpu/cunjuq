import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../src/auth/AuthContext';
import { getAuthErrorMessage } from '../../src/auth/errors';
import { isValidEmail } from '../../src/auth/validation';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useLanguage } from '../../src/LanguageContext';
import { colors, radii, spacing, typography } from '../../src/theme';

export default function ResetPasswordScreen() {
  const { t } = useLanguage();
  const {
    resetPassword,
    updatePassword,
    isConfigured,
    isRecoveryMode,
    authLinkError,
    clearAuthLinkError,
  } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  if (authLinkError) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={typography.title}>{t.resetTitle}</Text>
          <Text style={styles.message}>{t.authLinkError}</Text>
          <PrimaryButton
            label={t.forgotPassword}
            variant="secondary"
            onPress={clearAuthLinkError}
          />
        </View>
      </SafeAreaView>
    );
  }

  const submit = async () => {
    if (!isValidEmail(email)) {
      setMessage(t.invalidEmail);
      return;
    }
    if (!isConfigured) {
      setMessage(t.supabaseMissing);
      return;
    }

    setBusy(true);
    try {
      await resetPassword(email);
      setMessage(t.resetSent);
    } catch (error) {
      setMessage(getAuthErrorMessage(error, {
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

  const update = async () => {
    if (password.length < 8) {
      setMessage(t.password);
      return;
    }
    setBusy(true);
    try {
      await updatePassword(password);
      setMessage(t.passwordUpdated);
    } catch (error) {
      setMessage(getAuthErrorMessage(error, {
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
        <Text style={typography.title}>{t.resetTitle}</Text>
        {isRecoveryMode ? (
          <>
            <Text style={styles.label}>{t.newPassword}</Text>
            <TextInput
              accessibilityLabel={t.newPassword}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
            />
          </>
        ) : (
          <>
            <Text style={styles.label}>{t.email}</Text>
            <TextInput
              accessibilityLabel={t.email}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />
          </>
        )}
        {message ? <Text style={styles.message}>{message}</Text> : null}
        <PrimaryButton
          label={busy ? t.working : isRecoveryMode ? t.newPassword : t.sendResetLink}
          onPress={isRecoveryMode ? update : submit}
          disabled={busy}
        />
        {busy ? <ActivityIndicator accessibilityLabel={t.working} color={colors.primary} /> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: spacing.lg, gap: spacing.lg },
  label: { ...typography.muted },
  input: {
    minHeight: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  message: { ...typography.body, color: colors.primaryDark },
});
