import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../src/LanguageContext';
import { getPublicProfiles, type PublicProfile } from '../../src/profile/profileService';
import { colors, radii, spacing, typography } from '../../src/theme';

export default function DiscoverScreen() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      const safeSearch = search.replace(/[^a-zA-Z0-9 ._-]/g, '').trim();
      void getPublicProfiles(safeSearch).then(
        (results) => {
          if (active) {
            setProfiles(results);
            setError('');
          }
        },
        () => {
          if (active) setError(t.discoverError);
        },
      ).finally(() => {
        if (active) setLoading(false);
      });
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, t.discoverError]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={typography.title}>{t.discoverTitle}</Text>
        <Text style={typography.muted}>{t.discoverBody}</Text>
        <TextInput
          accessibilityLabel={t.searchProfiles}
          placeholder={t.searchProfiles}
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          value={search}
          onChangeText={(value) => {
            setLoading(true);
            setSearch(value);
          }}
          style={styles.search}
        />
        {loading ? <ActivityIndicator color={colors.primary} /> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!loading && !error && profiles.length === 0 ? (
          <Text style={typography.muted}>{t.noProfiles}</Text>
        ) : null}
        {profiles.map((profile) => (
          <Pressable
            key={profile.username}
            accessibilityRole="button"
            accessibilityLabel={`${profile.full_name}, ${profile.profession ?? profile.professional_title ?? ''}`}
            onPress={() => router.push({ pathname: '/u/[username]', params: { username: profile.username } })}
            style={styles.card}
          >
            <Text style={styles.name}>{profile.full_name}</Text>
            <Text style={styles.handle}>@{profile.username}</Text>
            {profile.professional_title ? <Text style={typography.body}>{profile.professional_title}</Text> : null}
            {profile.profession ? <Text style={typography.muted}>{profile.profession}</Text> : null}
            {profile.location ? <Text style={typography.muted}>{profile.location}</Text> : null}
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  search: {
    minHeight: 50,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    color: colors.text,
  },
  card: { padding: spacing.md, borderRadius: radii.md, backgroundColor: colors.surface, gap: spacing.xs },
  name: { ...typography.heading },
  handle: { color: colors.primary, fontWeight: '700' },
  error: { color: colors.danger },
});
