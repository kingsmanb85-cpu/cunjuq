import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../src/auth/AuthContext';
import { isValidEmail } from '../../src/auth/validation';
import { useLanguage } from '../../src/LanguageContext';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import {
  getOwnedImageUrl,
  getOwnedProfile,
  removeOwnedImage,
  saveOwnedProfile,
  uploadProfileImage,
  type EditableProfile,
  type PublicProfile,
} from '../../src/profile/profileService';
import { skillCategories } from '../../src/profile/skills';
import { isValidContactPhone, isValidWebsite } from '../../src/profile/validation';
import { colors, radii, spacing, typography } from '../../src/theme';

const blankProfile = (user: PublicProfile): EditableProfile => ({
  full_name: user.full_name,
  professional_title: user.professional_title,
  profession: user.profession,
  location: user.location,
  bio: user.bio,
  skill_categories: user.skill_categories,
  skills: user.skills,
  experience_summary: user.experience_summary,
  work_experience: user.work_experience,
  education: user.education,
  certificates: user.certificates,
  achievements: user.achievements,
  portfolio: user.portfolio,
  services: user.services,
  avatar_path: user.avatar_path,
  cover_path: user.cover_path,
  contact_email: user.contact_email,
  contact_phone: user.contact_phone,
  website_url: user.website_url,
  is_public: user.is_public,
});

function linesToText(values: string[]) {
  return values.join('\n');
}

function textToLines(value: string) {
  return value.split('\n').map((line) => line.trim()).filter(Boolean);
}

function ProfileField({
  label,
  value,
  onChangeText,
  multiline = false,
  keyboardType = 'default',
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  multiline?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'url';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === 'email-address' || keyboardType === 'url' ? 'none' : 'sentences'}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

export default function ProfileScreen() {
  const { t } = useLanguage();
  const { user, retryUsernameReservation } = useAuth();
  const [profile, setProfile] = useState<EditableProfile | null>(null);
  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [portfolioUrls, setPortfolioUrls] = useState<Record<string, string>>({});
  const [savedPublic, setSavedPublic] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [removedImagePaths, setRemovedImagePaths] = useState<string[]>([]);

  const loadProfile = useCallback(async (showLoading = true) => {
    if (!user) return;
    if (showLoading) setLoading(true);
    try {
      const loaded = await getOwnedProfile(user.id);
      setError('');
      if (!loaded) {
        setProfile(null);
        setUsername('');
        return;
      }
      setUsername(loaded.username);
      setProfile(blankProfile(loaded));
      setSavedPublic(loaded.is_public);
      const media = [
        ...(loaded.avatar_path ? [{ key: 'avatar', path: loaded.avatar_path }] : []),
        ...(loaded.cover_path ? [{ key: 'cover', path: loaded.cover_path }] : []),
        ...loaded.portfolio.map((item) => ({ key: item.imagePath, path: item.imagePath })),
      ];
      const results = await Promise.allSettled(media.map(async ({ key, path }) => ({
        key,
        url: await getOwnedImageUrl(path),
      })));
      const urls: Record<string, string> = {};
      let failedMedia = false;
      for (const result of results) {
        if (result.status === 'fulfilled') urls[result.value.key] = result.value.url;
        else failedMedia = true;
      }
      setAvatarUrl(urls.avatar ?? null);
      setCoverUrl(urls.cover ?? null);
      setPortfolioUrls(urls);
      if (failedMedia) setError(t.imageError);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t.profileLoadError);
    } finally {
      setLoading(false);
    }
  }, [user, t.imageError, t.profileLoadError]);

  useEffect(() => {
    const timer = setTimeout(() => { void loadProfile(false); }, 0);
    return () => clearTimeout(timer);
  }, [loadProfile]);

  const update = <K extends keyof EditableProfile>(key: K, value: EditableProfile[K]) => {
    setProfile((current) => current ? { ...current, [key]: value } : current);
    setMessage('');
  };

  const chooseImage = async (target: 'avatar' | 'cover' | 'portfolio') => {
    if (!user) return;
    if (target === 'portfolio' && !projectTitle.trim()) {
      setError(t.projectTitle);
      return;
    }
    setImageBusy(true);
    setError('');
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setError(t.imageError);
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.8,
      });
      if (result.canceled) return;

      const path = await uploadProfileImage(user.id, result.assets[0], target);
      if (target === 'avatar') {
        const previousPath = profile?.avatar_path;
        if (previousPath && previousPath !== path) {
          setRemovedImagePaths((paths) => [...paths, previousPath]);
        }
        update('avatar_path', path);
        setAvatarUrl(await getOwnedImageUrl(path));
      } else if (target === 'cover') {
        const previousPath = profile?.cover_path;
        if (previousPath && previousPath !== path) {
          setRemovedImagePaths((paths) => [...paths, previousPath]);
        }
        update('cover_path', path);
        setCoverUrl(await getOwnedImageUrl(path));
      } else {
        update('portfolio', [
          ...(profile?.portfolio ?? []),
          {
            id: `${Date.now()}`,
            title: projectTitle.trim(),
            description: projectDescription.trim(),
            imagePath: path,
          },
        ]);
        const signedUrl = await getOwnedImageUrl(path);
        setPortfolioUrls((current) => ({ ...current, [path]: signedUrl }));
        setProjectTitle('');
        setProjectDescription('');
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t.imageError);
    } finally {
      setImageBusy(false);
    }
  };

  const save = async () => {
    if (!user || !profile) return;
    if (profile.full_name.trim().length < 2) {
      setError(t.validationFullName);
      return;
    }
    if (profile.contact_email && !isValidEmail(profile.contact_email)) {
      setError(t.invalidEmail);
      return;
    }
    if (profile.contact_phone && !isValidContactPhone(profile.contact_phone)) {
      setError(t.invalidPhone);
      return;
    }
    if (profile.website_url && !isValidWebsite(profile.website_url)) {
      setError(t.invalidWebsite);
      return;
    }
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const saved = await saveOwnedProfile(user.id, {
        ...profile,
        full_name: profile.full_name.trim(),
        contact_email: profile.contact_email?.trim() || null,
        contact_phone: profile.contact_phone?.trim() || null,
        website_url: profile.website_url?.trim() || null,
      });
      setProfile(blankProfile(saved));
      setSavedPublic(saved.is_public);
      setMessage(t.profileSaved);
      const cleanup = await Promise.allSettled(
        removedImagePaths.map((path) => removeOwnedImage(user.id, path)),
      );
      const failedPaths = removedImagePaths.filter((_, index) => cleanup[index].status === 'rejected');
      setRemovedImagePaths(failedPaths);
      if (failedPaths.length > 0) setError(t.imageCleanupError);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t.profileSaveError);
    } finally {
      setSaving(false);
    }
  };

  const shareProfile = async () => {
    if (!username || !profile?.is_public) return;
    await Share.share({ message: `CUNJUQ profile: cunjuq://u/${username}` });
  };

  const retrySetup = async () => {
    setLoading(true);
    setError('');
    try {
      const complete = await retryUsernameReservation();
      if (!complete) throw new Error(t.profileReservationNeeded);
      await loadProfile();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t.profileReservationNeeded);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}><ActivityIndicator color={colors.primary} /></View>
      </SafeAreaView>
    );
  }

  if (!profile) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={typography.title}>{t.profileTitle}</Text>
          <Text style={typography.muted}>{t.profileReservationNeeded}</Text>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <PrimaryButton label={t.retryProfileSetup} onPress={() => void retrySetup()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={typography.title}>{t.profileTitle}</Text>
        <Text style={typography.muted}>{t.profileIntro}</Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.coverPhoto}
          onPress={() => void chooseImage('cover')}
          style={[styles.cover, coverUrl ? { backgroundColor: colors.surface } : null]}
        >
          {coverUrl ? <Image source={{ uri: coverUrl }} style={styles.coverImage} /> : null}
          <Text style={styles.photoAction}>{t.coverPhoto} · {t.addPhoto}</Text>
        </Pressable>

        <View style={styles.photoRow}>
          {avatarUrl ? (
            <Image
              source={{ uri: avatarUrl }}
              style={styles.avatar}
              accessibilityLabel={t.profilePhoto}
            />
          ) : null}
          <PrimaryButton
            label={t.profilePhoto}
            variant="secondary"
            disabled={imageBusy}
            onPress={() => void chooseImage('avatar')}
          />
        </View>

        <ProfileField label={t.fullName} value={profile.full_name} onChangeText={(value) => update('full_name', value)} />
        <Text style={styles.handle}>@{username}</Text>
        <ProfileField label={t.professionalHeadline} value={profile.professional_title ?? ''} onChangeText={(value) => update('professional_title', value || null)} />
        <ProfileField label={t.profession} value={profile.profession ?? ''} onChangeText={(value) => update('profession', value || null)} />
        <ProfileField label={t.location} value={profile.location ?? ''} onChangeText={(value) => update('location', value || null)} />
        <ProfileField label={t.biography} value={String(profile.bio.description ?? '')} multiline onChangeText={(value) => update('bio', { ...profile.bio, description: value })} />

        <Text style={styles.sectionTitle}>{t.specialties}</Text>
        <View style={styles.chips}>
          {skillCategories.map((category) => {
            const selected = profile.skill_categories.includes(category.id);
            return (
              <Pressable
                key={category.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                onPress={() => update(
                  'skill_categories',
                  selected
                    ? profile.skill_categories.filter((item) => item !== category.id)
                    : [...profile.skill_categories, category.id],
                )}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{t[category.label]}</Text>
              </Pressable>
            );
          })}
        </View>

        <ProfileField label={t.individualSkills} value={linesToText(profile.skills)} multiline onChangeText={(value) => update('skills', textToLines(value))} />
        <ProfileField label={t.experienceSummary} value={profile.experience_summary ?? ''} multiline onChangeText={(value) => update('experience_summary', value || null)} />
        <ProfileField label={t.workExperience} value={linesToText(profile.work_experience)} multiline onChangeText={(value) => update('work_experience', textToLines(value))} />
        <ProfileField label={t.education} value={linesToText(profile.education)} multiline onChangeText={(value) => update('education', textToLines(value))} />
        <ProfileField label={t.certificates} value={linesToText(profile.certificates)} multiline onChangeText={(value) => update('certificates', textToLines(value))} />
        <ProfileField label={t.achievements} value={linesToText(profile.achievements)} multiline onChangeText={(value) => update('achievements', textToLines(value))} />
        <ProfileField label={t.services} value={linesToText(profile.services)} multiline onChangeText={(value) => update('services', textToLines(value))} />

        <Text style={styles.sectionTitle}>{t.portfolio}</Text>
        {profile.portfolio.map((item) => (
          <View key={item.id} style={styles.projectCard}>
            {portfolioUrls[item.imagePath] ? (
              <Image
                source={{ uri: portfolioUrls[item.imagePath] }}
                style={styles.projectImage}
                accessibilityLabel={`${t.portfolio}: ${item.title}`}
              />
            ) : null}
            <Text style={styles.projectTitle}>{item.title}</Text>
            <Text style={typography.muted}>{item.description}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${t.remove}: ${item.title}`}
              onPress={() => {
                update('portfolio', profile.portfolio.filter((project) => project.id !== item.id));
                setRemovedImagePaths((paths) => [...paths, item.imagePath]);
              }}
            >
              <Text style={styles.removeText}>{t.remove}</Text>
            </Pressable>
          </View>
        ))}
        {profile.portfolio.length === 0 ? <Text style={typography.muted}>{t.noPortfolio}</Text> : null}
        <ProfileField label={t.projectTitle} value={projectTitle} onChangeText={setProjectTitle} />
        <ProfileField label={t.projectDescription} value={projectDescription} onChangeText={setProjectDescription} multiline />
        <PrimaryButton
          label={t.addPortfolioPhoto}
          variant="secondary"
          disabled={imageBusy || !projectTitle.trim()}
          onPress={() => void chooseImage('portfolio')}
        />
        {imageBusy ? <ActivityIndicator color={colors.primary} /> : null}

        <View style={styles.visibility}>
          <View style={styles.visibilityCopy}>
            <Text style={styles.label}>{t.publicProfile}</Text>
            <Text style={typography.muted}>{t.profileVisibilityNote}</Text>
          </View>
          <Switch
            accessibilityLabel={t.publicProfile}
            value={profile.is_public}
            onValueChange={(value) => update('is_public', value)}
          />
        </View>
        <ProfileField label={t.contactEmail} value={profile.contact_email ?? ''} keyboardType="email-address" onChangeText={(value) => update('contact_email', value || null)} />
        <ProfileField label={t.contactPhone} value={profile.contact_phone ?? ''} keyboardType="phone-pad" onChangeText={(value) => update('contact_phone', value || null)} />
        <ProfileField label={t.website} value={profile.website_url ?? ''} keyboardType="url" onChangeText={(value) => update('website_url', value || null)} />

        {message ? <Text style={styles.success}>{message}</Text> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton label={saving ? t.savingProfile : t.saveProfile} disabled={saving} onPress={() => void save()} />
        {saving ? <ActivityIndicator accessibilityLabel={t.savingProfile} color={colors.primary} /> : null}
        {savedPublic ? (
          <PrimaryButton label={t.shareProfile} variant="secondary" onPress={() => void shareProfile()} />
        ) : null}
        <PrimaryButton label={t.discoverTitle} variant="secondary" onPress={() => router.push('/(tabs)/discover')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  field: { gap: spacing.xs },
  label: { ...typography.muted, fontWeight: '700' },
  input: {
    minHeight: 50,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    color: colors.text,
  },
  multiline: { minHeight: 100, paddingTop: spacing.md },
  cover: {
    height: 150,
    borderRadius: radii.lg,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  coverImage: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  photoAction: { color: colors.surface, fontWeight: '700', backgroundColor: '#0008', padding: 8, borderRadius: 8 },
  photoRow: { minHeight: 70, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.surface },
  handle: { color: colors.primary, fontWeight: '800' },
  sectionTitle: { ...typography.heading, marginTop: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { borderWidth: 1, borderColor: colors.border, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999 },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text, fontSize: 13 },
  chipTextSelected: { color: colors.surface, fontWeight: '700' },
  projectCard: { padding: spacing.md, backgroundColor: colors.surface, borderRadius: radii.md, gap: spacing.xs },
  projectImage: { width: '100%', height: 150, borderRadius: radii.md },
  projectTitle: { ...typography.body, fontWeight: '800' },
  removeText: { color: colors.danger, fontWeight: '700' },
  visibility: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  visibilityCopy: { flex: 1, gap: spacing.xs },
  success: { color: colors.primary, fontWeight: '700' },
  error: { color: colors.danger },
});
