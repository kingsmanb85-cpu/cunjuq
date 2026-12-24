import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../src/LanguageContext';
import {
  getPublicProfile,
  getPublicProfileMedia,
  type PublicProfile,
} from '../../src/profile/profileService';
import { getSkillCategoryLabel } from '../../src/profile/skills';
import { isValidContactPhone, isValidWebsite } from '../../src/profile/validation';
import { colors, radii, spacing, typography } from '../../src/theme';

export default function PublicProfileScreen() {
  const { username } = useLocalSearchParams<{ username: string }>();
  const { t, language } = useLanguage();
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [media, setMedia] = useState<Record<string, string>>({});
  const [mediaUnavailable, setMediaUnavailable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [contactError, setContactError] = useState('');

  const openContact = async (value: string, type: 'email' | 'phone' | 'website') => {
    let url = '';
    if (type === 'email' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) url = `mailto:${value}`;
    if (type === 'phone' && isValidContactPhone(value)) url = `tel:${value}`;
    if (type === 'website' && isValidWebsite(value)) url = value;
    if (!url) {
      setContactError(t.contactError);
      return;
    }
    try {
      await Linking.openURL(url);
      setContactError('');
    } catch {
      setContactError(t.contactError);
    }
  };

  useEffect(() => {
    let active = true;
    void getPublicProfile(username).then(async (result) => {
      if (!active) return;
      setProfile(result);
      if (result?.avatar_path || result?.cover_path || result?.portfolio.length) {
        try {
          const urls = await getPublicProfileMedia(username);
          if (active) setMedia(urls);
        } catch {
          if (active) setMediaUnavailable(true);
        }
      }
    }, () => {
        if (active) setError(t.discoverError);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [username, t.discoverError]);

  if (loading) {
    return <SafeAreaView style={styles.centered}><ActivityIndicator color={colors.primary} /></SafeAreaView>;
  }
  if (error || !profile) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={typography.body}>{error || t.profilePrivate}</Text>
      </SafeAreaView>
    );
  }

  const description = typeof profile.bio.description === 'string' ? profile.bio.description : '';
  const sections: [string, string[]][] = [
    [t.workExperience, profile.work_experience],
    [t.education, profile.education],
    [t.certificates, profile.certificates],
    [t.achievements, profile.achievements],
    [t.services, profile.services],
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        {profile.cover_path && media[profile.cover_path] ? (
          <Image source={{ uri: media[profile.cover_path] }} style={styles.cover} accessibilityLabel={t.coverPhoto} />
        ) : null}
        {profile.avatar_path && media[profile.avatar_path] ? (
          <Image source={{ uri: media[profile.avatar_path] }} style={styles.avatar} accessibilityLabel={t.profilePhoto} />
        ) : null}
        <Text style={typography.title}>{profile.full_name}</Text>
        <Text style={styles.handle}>@{profile.username}</Text>
        {profile.professional_title ? <Text style={typography.heading}>{profile.professional_title}</Text> : null}
        {profile.profession ? <Text style={typography.muted}>{profile.profession}</Text> : null}
        {profile.location ? <Text style={typography.muted}>{profile.location}</Text> : null}
        {description ? <Text style={typography.body}>{description}</Text> : null}
        {profile.experience_summary ? <Text style={typography.body}>{profile.experience_summary}</Text> : null}
        {profile.skill_categories.length > 0 || profile.skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={typography.heading}>{t.specialties}</Text>
            {profile.skill_categories.map((category) => (
              <Text key={category} style={typography.body}>{getSkillCategoryLabel(category, language)}</Text>
            ))}
            {profile.skills.map((skill) => <Text key={skill} style={typography.body}>{skill}</Text>)}
          </View>
        ) : null}
        {sections.map(([title, items]) => items.length > 0 ? (
          <View key={title} style={styles.section}>
            <Text style={typography.heading}>{title}</Text>
            {items.map((item, index) => <Text key={`${title}-${index}`} style={typography.body}>{item}</Text>)}
          </View>
        ) : null)}
        {profile.portfolio.length > 0 ? (
          <View style={styles.section}>
            <Text style={typography.heading}>{t.portfolio}</Text>
            {profile.portfolio.map((item) => (
              <View key={item.id} style={styles.card}>
                {media[item.imagePath] ? (
                  <Image source={{ uri: media[item.imagePath] }} style={styles.projectImage} accessibilityLabel={`${t.portfolio}: ${item.title}`} />
                ) : null}
                <Text style={typography.body}>{item.title}</Text>
                <Text style={typography.muted}>{item.description}</Text>
              </View>
            ))}
          </View>
        ) : null}
        {mediaUnavailable ? <Text style={typography.muted}>{t.profileImagesUnavailable}</Text> : null}
        {profile.contact_email ? (
          <Pressable accessibilityRole="link" onPress={() => void openContact(profile.contact_email ?? '', 'email')}>
            <Text style={styles.contact}>{profile.contact_email}</Text>
          </Pressable>
        ) : null}
        {profile.contact_phone ? (
          <Pressable accessibilityRole="link" onPress={() => void openContact(profile.contact_phone ?? '', 'phone')}>
            <Text style={styles.contact}>{profile.contact_phone}</Text>
          </Pressable>
        ) : null}
        {profile.website_url ? (
          <Pressable accessibilityRole="link" onPress={() => void openContact(profile.website_url ?? '', 'website')}>
            <Text style={styles.contact}>{profile.website_url}</Text>
          </Pressable>
        ) : null}
        {contactError ? <Text style={styles.contactError}>{contactError}</Text> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  content: { padding: spacing.lg, gap: spacing.md },
  cover: { width: '100%', height: 170, borderRadius: radii.lg },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.surface },
  handle: { color: colors.primary, fontWeight: '800' },
  section: { gap: spacing.sm },
  card: { padding: spacing.md, borderRadius: radii.md, backgroundColor: colors.surface },
  projectImage: { width: '100%', height: 160, borderRadius: radii.md, marginBottom: spacing.sm },
  contact: { color: colors.primary, fontWeight: '700' },
  contactError: { color: colors.danger },
});
