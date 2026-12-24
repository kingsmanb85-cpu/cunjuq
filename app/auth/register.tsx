import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../src/auth/AuthContext';
import { getAuthErrorMessage } from '../../src/auth/errors';
import { normalizeUsername, validateRegistration } from '../../src/auth/validation';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useLanguage } from '../../src/LanguageContext';
import { colors, radii, spacing, typography } from '../../src/theme';

export default function RegisterScreen() {
  const { t } = useLanguage();
  const { register, isConfigured } = useAuth();
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const validationErrors = validateRegistration({
      fullName,
      username,
      email,
      password,
      confirmPassword,
    }, {
      fullName: t.validationFullName,
      username: t.validationUsername,
      email: t.validationEmail,
      password: t.validationPassword,
      confirmPassword: t.validationConfirmPassword,
    });
    if (!termsAccepted) validationErrors.terms = t.termsRequired;
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    if (!isConfigured) {
      setErrors({ form: t.supabaseMissing });
      return;
    }

    setBusy(true);
    try {
      const result = await register({
        fullName,
        username: normalizeUsername(username),
        email,
        password,
      });
      if (result.emailConfirmationRequired) {
        setErrors({ form: t.emailConfirmation });
      } else {
        router.replace('/(tabs)/home');
      }
    } catch (error) {
      setErrors({ form: getAuthErrorMessage(error, {
        userAlreadyExists: t.authUserExists,
        invalidCredentials: t.authInvalidCredentials,
        emailNotConfirmed: t.authEmailNotConfirmed,
        weakPassword: t.authWeakPassword,
        rateLimited: t.authRateLimited,
        generic: t.authGenericError,
      }) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={typography.title}>{t.registerTitle}</Text>
        <View style={styles.fields}>
          {([
            ['fullName', t.fullName, fullName, setFullName],
            ['username', t.username, username, setUsername],
            ['email', t.email, email, setEmail],
          ] as const).map(([key, label, value, setter]) => (
            <View key={key}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                accessibilityLabel={label}
                value={value}
                onChangeText={setter}
                autoCapitalize={key === 'email' || key === 'username' ? 'none' : 'words'}
                keyboardType={key === 'email' ? 'email-address' : 'default'}
                style={styles.input}
              />
              {errors[key] ? <Text style={styles.error}>{errors[key]}</Text> : null}
            </View>
          ))}
          {([
            ['password', t.password, password, setPassword],
            ['confirmPassword', t.confirmPassword, confirmPassword, setConfirmPassword],
          ] as const).map(([key, label, value, setter]) => (
            <View key={key}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                accessibilityLabel={label}
                value={value}
                onChangeText={setter}
                secureTextEntry
                style={styles.input}
              />
              {errors[key] ? <Text style={styles.error}>{errors[key]}</Text> : null}
            </View>
          ))}
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: termsAccepted }}
            onPress={() => setTermsAccepted((accepted) => !accepted)}
            style={styles.termsRow}
          >
            <View style={[styles.checkbox, termsAccepted && styles.checkboxChecked]} />
            <Text style={typography.muted}>{t.termsAgreement}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => router.push('/legal')}>
            <Text style={styles.legalLink}>{t.legalView}</Text>
          </Pressable>
          <PrimaryButton
            label={busy ? t.working : t.createAccount}
            onPress={submit}
            disabled={busy}
          />
          {busy ? <ActivityIndicator accessibilityLabel={t.working} color={colors.primary} /> : null}
          {errors.terms ? <Text style={styles.error}>{errors.terms}</Text> : null}
          {errors.form ? <Text style={styles.error}>{errors.form}</Text> : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg },
  fields: { gap: spacing.md },
  label: { ...typography.muted, marginBottom: spacing.sm },
  input: {
    minHeight: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    color: colors.text,
  },
  error: { color: colors.danger, marginTop: spacing.sm, lineHeight: 20 },
  termsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
  },
  checkboxChecked: { borderColor: colors.primary, backgroundColor: colors.primary },
  legalLink: { color: colors.primary, fontWeight: '700' },
});
