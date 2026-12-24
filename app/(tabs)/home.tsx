import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandMark } from '../../src/components/BrandMark';
import { useAuth } from '../../src/auth/AuthContext';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useLanguage } from '../../src/LanguageContext';
import { colors, radii, shadows, spacing, typography } from '../../src/theme';

export default function HomeScreen() {
  const { t } = useLanguage();
  const { user, usernameReservationStatus, retryUsernameReservation } = useAuth();
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <BrandMark compact />
        <Text style={[typography.title, styles.title]}>{t.homeTitle}</Text>
        <Text style={typography.muted}>{t.homeBody}</Text>
        <View style={styles.profileCard}>
          <View style={styles.profileCopy}>
            <Text style={styles.profileLabel}>CUNJUQ</Text>
            <Text style={typography.heading}>{user?.user_metadata.full_name ?? user?.email}</Text>
            <Text style={typography.muted}>{t.profileIntro}</Text>
            {usernameReservationStatus === 'pending' ? (
              <Text style={typography.muted}>{t.usernameReservationPending}</Text>
            ) : null}
            {usernameReservationStatus === 'failed' ? (
              <>
                <Text style={typography.muted}>{t.usernameReservationFailed}</Text>
                <PrimaryButton
                  label={t.retryUsername}
                  variant="secondary"
                  onPress={() => void retryUsernameReservation()}
                />
              </>
            ) : null}
          </View>
          <PrimaryButton
            label={t.editProfile}
            onPress={() => router.push('/(tabs)/profile')}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.aboutTitle}
          style={styles.linkCard}
          onPress={() => router.push('/about')}
        >
          <Text style={styles.linkTitle}>{t.aboutTitle}</Text>
          <Text style={typography.muted}>→</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  title: { marginTop: spacing.lg },
  profileCard: {
    marginTop: spacing.sm,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    ...shadows.card,
  },
  profileCopy: { padding: spacing.lg, gap: 4 },
  profileLabel: { color: colors.primary, fontSize: 12, fontWeight: '900' },
  linkCard: {
    minHeight: 64,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkTitle: { ...typography.body, fontWeight: '800' },
});
