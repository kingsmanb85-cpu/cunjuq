export function isValidSupabaseConfig(url: string | undefined, key: string | undefined) {
  if (!url || !key || !key.startsWith('sb_publishable_')) return false;
  try {
    const parsedUrl = new URL(url);
    return (
      parsedUrl.protocol === 'https:' ||
      (parsedUrl.protocol === 'http:' && parsedUrl.hostname === 'localhost')
    );
  } catch {
    return false;
  }
}
