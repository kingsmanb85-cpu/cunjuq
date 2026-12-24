import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandMark } from '../src/components/BrandMark';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useLanguage } from '../src/LanguageContext';
import { Language } from '../src/locales';
import { colors, radii, spacing, typography } from '../src/theme';

export default function OnboardingScreen() {
  const { language, setLanguage, t } = useLanguage();

  const options: { value: Language; label: string }[] = [
    { value: 'en', label: t.english },
    { value: 'so', label: t.somali },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <BrandMark />
        <View style={styles.copy}>
          <Text style={typography.heading}>{t.chooseLanguage}</Text>
          <Text style={[typography.muted, styles.body]}>{t.onboardingBody}</Text>
        </View>

        <View style={styles.options}>
          {options.map((option) => {
            const active = language === option.value;
            return (
              <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setLanguage(option.value)}
                style={[styles.option, active && styles.optionActive]}
              >
                <View style={[styles.radio, active && styles.radioActive]} />
                <Text style={[styles.optionText, active && styles.optionTextActive]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <PrimaryButton
          label={t.continue}
          onPress={() => router.replace('/auth/register')}
          style={styles.continue}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: spacing.lg },
  copy: { marginTop: 64 },
  body: { marginTop: spacing.sm },
  options: { marginTop: spacing.xl, gap: spacing.sm },
  option: {
    minHeight: 64,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  optionActive: { borderColor: colors.primary, backgroundColor: '#F4F7FF' },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
  },
  radioActive: { borderWidth: 6, borderColor: colors.primary },
  optionText: { ...typography.body, fontWeight: '700' },
  optionTextActive: { color: colors.primaryDark },
  continue: { marginTop: 'auto' },
});
