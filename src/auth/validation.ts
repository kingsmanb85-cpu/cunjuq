export function normalizeUsername(value: string) {
  return value.trim().toLowerCase().normalize('NFKC').replace(/\s+/g, '');
}

export function isValidUsername(value: string) {
  if (/\s/.test(value)) return false;
  return /^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/.test(normalizeUsername(value));
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPassword(value: string) {
  return value.length >= 8;
}

export type RegistrationErrorMessages = {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const defaultRegistrationErrors: RegistrationErrorMessages = {
  fullName: 'Enter your full name.',
  username: 'Use 3–30 lowercase letters, numbers, dots, underscores or hyphens.',
  email: 'Enter a valid email address.',
  password: 'Password must contain at least 8 characters.',
  confirmPassword: 'Passwords do not match.',
};

export function validateRegistration(input: {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}, messages = defaultRegistrationErrors) {
  const errors: Record<string, string> = {};
  if (input.fullName.trim().length < 2) errors.fullName = messages.fullName;
  if (!isValidUsername(input.username)) {
    errors.username = messages.username;
  }
  if (!isValidEmail(input.email)) errors.email = messages.email;
  if (!isValidPassword(input.password)) {
    errors.password = messages.password;
  }
  if (input.confirmPassword !== input.password) {
    errors.confirmPassword = messages.confirmPassword;
  }
  return errors;
}
