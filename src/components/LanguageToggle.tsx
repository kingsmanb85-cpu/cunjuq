import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../LanguageContext';
import { colors, radii } from '../theme';

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <View style={styles.row}>
      {(['en', 'so'] as const).map((option) => {
        const active = language === option;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => setLanguage(option)}
            style={[styles.option, active && styles.active]}
          >
            <Text style={[styles.text, active && styles.activeText]}>
              {option === 'en' ? t.english : t.somali}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    padding: 4,
    borderRadius: radii.lg,
    backgroundColor: colors.lightBlue,
  },
  option: { borderRadius: radii.md, paddingHorizontal: 12, paddingVertical: 8 },
  active: { backgroundColor: colors.surface },
  text: { color: colors.primaryDark, fontSize: 13, fontWeight: '700' },
  activeText: { color: colors.primary },
});
