export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  imagePath: string;
};

export type PublicProfile = {
  user_id: string | null;
  username: string;
  full_name: string;
  professional_title: string | null;
  profession: string | null;
  location: string | null;
  bio: Record<string, unknown>;
  skill_categories: string[];
  skills: string[];
  experience_summary: string | null;
  work_experience: string[];
  education: string[];
  certificates: string[];
  achievements: string[];
  portfolio: PortfolioItem[];
  services: string[];
  avatar_path: string | null;
  cover_path: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  website_url: string | null;
  is_public: boolean;
};

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function parsePortfolio(value: unknown): PortfolioItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (
      typeof item === 'object' &&
      item !== null &&
      'id' in item && typeof item.id === 'string' &&
      'title' in item && typeof item.title === 'string' &&
      'description' in item && typeof item.description === 'string' &&
      'imagePath' in item && typeof item.imagePath === 'string'
    ) {
      return [{ id: item.id, title: item.title, description: item.description, imagePath: item.imagePath }];
    }
    return [];
  });
}

export function parsePublicProfile(value: unknown): PublicProfile | null {
  if (
    typeof value !== 'object' || value === null ||
    !('username' in value) || typeof value.username !== 'string' ||
    !('full_name' in value) || typeof value.full_name !== 'string'
  ) return null;

  const username = value.username;
  const fullName = value.full_name;
  const row = value as Record<string, unknown>;
  const stringOrNull = (field: string) =>
    typeof row[field] === 'string' ? row[field] as string : null;
  const stringsOrEmpty = (field: string) =>
    isStringArray(row[field]) ? row[field] : [];

  return {
    user_id: typeof row.user_id === 'string' ? row.user_id : null,
    username,
    full_name: fullName,
    professional_title: stringOrNull('professional_title'),
    profession: stringOrNull('profession'),
    location: stringOrNull('location'),
    bio: typeof row.bio === 'object' && row.bio !== null && !Array.isArray(row.bio)
      ? row.bio as Record<string, unknown>
      : {},
    skill_categories: stringsOrEmpty('skill_categories'),
    skills: stringsOrEmpty('skills'),
    experience_summary: stringOrNull('experience_summary'),
    work_experience: stringsOrEmpty('work_experience'),
    education: stringsOrEmpty('education'),
    certificates: stringsOrEmpty('certificates'),
    achievements: stringsOrEmpty('achievements'),
    portfolio: parsePortfolio(row.portfolio),
    services: stringsOrEmpty('services'),
    avatar_path: stringOrNull('avatar_path'),
    cover_path: stringOrNull('cover_path'),
    contact_email: stringOrNull('contact_email'),
    contact_phone: stringOrNull('contact_phone'),
    website_url: stringOrNull('website_url'),
    is_public: row.is_public === true,
  };
}

export type EditableProfile = Omit<PublicProfile, 'user_id' | 'username'>;
export type PublicProfileMedia = Record<string, string>;
