import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LanguageToggle } from '../../src/components/LanguageToggle';
import { useAuth } from '../../src/auth/AuthContext';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useLanguage } from '../../src/LanguageContext';
import { colors, spacing, typography } from '../../src/theme';

export default function SettingsScreen() {
  const { t } = useLanguage();
  const { user, logout, deleteAccount } = useAuth();
  const [logoutError, setLogoutError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      setLogoutError(t.logoutError);
    }
  };
  const handleDelete = async () => {
    setDeleteError('');
    setDeleting(true);
    try {
      const mediaCleanupComplete = await deleteAccount();
      Alert.alert(mediaCleanupComplete ? t.accountDeleteDone : t.accountDeleteCleanupWarning);
    } catch {
      setDeleteError(t.accountDeleteError);
    } finally {
      setDeleting(false);
    }
  };
  const confirmDelete = () => {
    Alert.alert(t.accountDeleteConfirmTitle, t.accountDeleteConfirmBody, [
      { text: t.cancel, style: 'cancel' },
      { text: t.confirmDeletion, style: 'destructive', onPress: () => void handleDelete() },
    ]);
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.title}>{t.settingsTitle}</Text>
        <Text style={[typography.muted, styles.body]}>{t.settingsBody}</Text>
        <LanguageToggle />
        {user ? (
          <PrimaryButton
            label={t.logout}
            variant="secondary"
            onPress={() => void handleLogout()}
          />
        ) : (
          <Text style={typography.muted}>{t.notSignedIn}</Text>
        )}
        {logoutError ? <Text style={typography.muted}>{logoutError}</Text> : null}
        <Pressable accessibilityRole="button" onPress={() => router.push('/legal')}>
          <Text style={styles.legalLink}>{t.legalView}</Text>
        </Pressable>
        {user ? (
          <PrimaryButton
            label={deleting ? t.deletingAccount : t.accountDelete}
            variant="secondary"
            disabled={deleting}
            onPress={confirmDelete}
          />
        ) : null}
        {deleting ? <ActivityIndicator accessibilityLabel={t.deletingAccount} color={colors.primary} /> : null}
        {deleteError ? <Text style={styles.error}>{deleteError}</Text> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.md },
  body: { marginBottom: spacing.sm },
  legalLink: { color: colors.primary, fontWeight: '700' },
  error: { color: colors.danger },
});
