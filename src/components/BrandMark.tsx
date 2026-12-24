import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <View style={[styles.row, compact && styles.compact]}>
      <View style={[styles.mark, compact && styles.markCompact]}>
        <View style={styles.markInner} />
      </View>
      <Text style={[styles.word, compact && styles.wordCompact]}>CUNJUQ</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  compact: { gap: 8 },
  mark: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markCompact: { width: 36, height: 36, borderRadius: 11 },
  markInner: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 4,
    borderColor: colors.surface,
  },
  word: { color: colors.primaryDark, fontSize: 22, fontWeight: '900', letterSpacing: 1.2 },
  wordCompact: { fontSize: 18 },
});
