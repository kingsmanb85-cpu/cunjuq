export function isValidContactPhone(value: string) {
  return /^\+?[0-9 ()-]{6,20}$/.test(value);
}

export function isValidWebsite(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}
