import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useLanguage } from '../src/LanguageContext';
import { colors, radii, spacing, typography } from '../src/theme';

export default function LegalScreen() {
  const { t } = useLanguage();
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.title}>{t.legalTitle}</Text>
        <View style={styles.notice}>
          <Text style={styles.noticeText}>{t.legalDraftNotice}</Text>
        </View>
        <Text style={typography.heading}>{t.termsTitle}</Text>
        <Text style={typography.body}>{t.termsBody}</Text>
        <Text style={typography.heading}>{t.privacyTitle}</Text>
        <Text style={typography.body}>{t.privacyBody}</Text>
        <PrimaryButton label={t.continue} variant="secondary" onPress={() => router.back()} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  notice: { padding: spacing.md, borderRadius: radii.md, backgroundColor: '#FFF3D6' },
  noticeText: { ...typography.muted, color: colors.text },
});
