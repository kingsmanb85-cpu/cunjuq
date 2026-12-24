import { router } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useLanguage } from '../src/LanguageContext';
import { colors, radii, spacing, typography } from '../src/theme';

export default function AboutScreen() {
  const { t } = useLanguage();
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.title}>{t.aboutTitle}</Text>
        <Image
          source={require('../assets/images/optimized/founder-story-optimized.jpg')}
          style={styles.photo}
          resizeMode="cover"
          accessibilityLabel={t.founderPhotoAlt}
        />
        <Text style={[typography.heading, styles.section]}>{t.founderTitle}</Text>
        <Text style={typography.body}>{t.founderStory}</Text>
        <View style={styles.mission}>
          <Text style={styles.missionLabel}>CUNJUQ</Text>
          <Text style={[typography.body, styles.missionText]}>{t.mission}</Text>
        </View>
        <PrimaryButton
          label={t.continue}
          variant="secondary"
          onPress={() => router.back()}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  photo: {
    width: '100%',
    height: 320,
    borderRadius: radii.lg,
  },
  section: { marginTop: spacing.sm },
  mission: {
    backgroundColor: colors.primaryDark,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  missionLabel: { color: '#9FC3FF', fontSize: 12, fontWeight: '900', marginBottom: 8 },
  missionText: { color: colors.surface },
});
