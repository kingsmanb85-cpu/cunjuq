type AuthErrorMessages = {
  userAlreadyExists: string;
  invalidCredentials: string;
  emailNotConfirmed: string;
  weakPassword: string;
  rateLimited: string;
  generic: string;
};

export function getAuthErrorMessage(error: unknown, localized: AuthErrorMessages) {
  if (!(error instanceof Error)) return localized.generic;

  const code = 'code' in error ? String(error.code) : '';
  const messages: Record<string, string> = {
    user_already_exists: localized.userAlreadyExists,
    invalid_credentials: localized.invalidCredentials,
    email_not_confirmed: localized.emailNotConfirmed,
    weak_password: localized.weakPassword,
    over_email_send_rate_limit: localized.rateLimited,
    over_request_rate_limit: localized.rateLimited,
  };

  return messages[code] || localized.generic;
}
