import { router } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandMark } from '../src/components/BrandMark';
import { LanguageToggle } from '../src/components/LanguageToggle';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useLanguage } from '../src/LanguageContext';
import { colors, radii, shadows, spacing, typography } from '../src/theme';

export default function WelcomeScreen() {
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <BrandMark />
          <LanguageToggle />
        </View>

        <View style={styles.heroCard}>
          <Image
            source={require('../assets/images/optimized/founder-story-optimized.jpg')}
            style={styles.heroImage}
            resizeMode="cover"
            accessibilityLabel={t.founderPhotoAlt}
          />
          <View style={styles.heroShade} />
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>{t.welcomeEyebrow}</Text>
            <Text style={styles.heroTitle}>{t.welcomeTitle}</Text>
          </View>
        </View>

        <Text style={styles.body}>{t.welcomeBody}</Text>
        <View style={styles.actions}>
          <PrimaryButton
            label={t.getStarted}
            onPress={() => router.push('/onboarding')}
          />
          <PrimaryButton
            label={t.signIn}
            variant="secondary"
            onPress={() => router.push('/auth/login')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroCard: {
    height: 390,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.primaryDark,
    ...shadows.card,
  },
  heroImage: { width: '100%', height: '100%' },
  heroShade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(12, 35, 82, 0.28)',
  },
  heroCopy: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
  },
  eyebrow: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '900',
  },
  body: {
    ...typography.body,
    color: colors.muted,
  },
  actions: { gap: spacing.sm, marginTop: 'auto' },
});
