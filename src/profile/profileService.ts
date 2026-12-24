import type { ImagePickerAsset } from 'expo-image-picker';
import { getSupabaseClient } from '../supabase/client';
import {
  parsePublicProfile,
  type EditableProfile,
  type PublicProfile,
  type PublicProfileMedia,
} from './profileModels';

const profileColumns = [
  'user_id', 'username', 'full_name', 'professional_title', 'profession',
  'location', 'bio', 'skill_categories', 'skills', 'experience_summary',
  'work_experience', 'education', 'certificates', 'achievements', 'portfolio',
  'services', 'avatar_path', 'cover_path', 'contact_email', 'contact_phone',
  'website_url', 'is_public',
].join(',');
const publicProfileColumns = profileColumns.split(',').filter((column) => column !== 'user_id').join(',');

export { parsePublicProfile };
export type { EditableProfile, PublicProfile, PublicProfileMedia } from './profileModels';

export async function getOwnedProfile(userId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('public_profiles')
    .select(profileColumns)
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return data ? parsePublicProfile(data) : null;
}

export async function getPublicProfiles(search = '') {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  let query = supabase
    .from('public_profiles')
    .select(publicProfileColumns)
    .eq('is_public', true)
    .order('full_name')
    .limit(50);
  if (search) query = query.or(`full_name.ilike.%${search}%,username.ilike.%${search}%,profession.ilike.%${search}%`);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(parsePublicProfile).filter((profile): profile is PublicProfile => profile !== null);
}

export async function getPublicProfile(username: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('public_profiles')
    .select(publicProfileColumns)
    .eq('username', username)
    .eq('is_public', true)
    .maybeSingle();
  if (error) throw error;
  return data ? parsePublicProfile(data) : null;
}

export async function getPublicProfileMedia(username: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase.functions.invoke('public-profile-media', {
    body: { username },
  });
  if (error) throw error;
  if (typeof data?.media !== 'object' || data.media === null || Array.isArray(data.media)) {
    throw new Error('The public profile media response was invalid.');
  }
  const media: PublicProfileMedia = {};
  for (const [path, url] of Object.entries(data.media)) {
    if (typeof url !== 'string') throw new Error('The public profile media response was invalid.');
    media[path] = url;
  }
  return media;
}

export async function saveOwnedProfile(userId: string, profile: EditableProfile) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('public_profiles')
    .update(profile)
    .eq('user_id', userId)
    .select(profileColumns)
    .single();
  if (error) throw error;
  const parsed = parsePublicProfile(data);
  if (!parsed) throw new Error('The saved profile response was invalid.');
  return parsed;
}

export async function uploadProfileImage(
  userId: string,
  asset: ImagePickerAsset,
  category: 'avatar' | 'cover' | 'portfolio',
) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const contentType = asset.mimeType ?? 'image/jpeg';
  if (!allowedTypes.includes(contentType)) throw new Error('Choose a JPEG, PNG, or WebP image.');
  if (typeof asset.fileSize === 'number' && asset.fileSize > 10 * 1024 * 1024) {
    throw new Error('Choose an image smaller than 10 MB.');
  }

  const response = await fetch(asset.uri);
  if (!response.ok) throw new Error('The selected image could not be read.');
  const image = await response.blob();
  if (image.size > 10 * 1024 * 1024) throw new Error('Choose an image smaller than 10 MB.');

  const extension = contentType === 'image/jpeg' ? 'jpg' : contentType.split('/')[1];
  const path = `${userId}/${category}/${Date.now()}.${extension}`;
  const { error } = await supabase.storage
    .from('profile-images')
    .upload(path, image, { contentType, upsert: false });
  if (error) throw error;
  return path;
}

export async function getOwnedImageUrl(path: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase.storage
    .from('profile-images')
    .createSignedUrl(path, 60 * 60);
  if (error) throw error;
  return data.signedUrl;
}

export async function removeOwnedImage(userId: string, path: string) {
  if (!path.startsWith(`${userId}/`)) throw new Error('Cannot remove an image owned by another user.');
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.storage.from('profile-images').remove([path]);
  if (error) throw error;
}
