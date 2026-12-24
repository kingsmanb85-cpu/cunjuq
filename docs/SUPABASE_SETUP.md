# Connect the CUNJUQ Supabase Project

The CUNJUQ project already exists on the Free plan. No paid upgrade or GitHub
repository import is required.

## Confirm dashboard settings

1. Open [Supabase Dashboard](https://supabase.com/dashboard) and select the
   existing CUNJUQ project.
2. Under **Authentication > Sign In / Providers**, confirm Email sign-in is
   enabled and choose the email-confirmation behavior.
3. Under **Authentication > URL Configuration**, allow:
   - `cunjuq://auth/login`
   - `cunjuq://auth/reset-password`
4. Configure email templates and sender settings as desired. Email delivery
   limits and custom SMTP may vary by plan; do not upgrade without approval.

The public Project URL and publishable key are already in the local, ignored
`.env`. They are public client configuration. Keep Row Level Security enabled
and never put a service-role/secret key in an `EXPO_PUBLIC_` variable.

## Database and Storage

The local migration creates private/public profile data, username reservations,
Row Level Security policies and a private `profile-images` bucket. New profiles
default to private. Review it before any deployment:

- `supabase/migrations/20261224000000_initial_profile_security.sql`
- `supabase/functions/reserve-username/index.ts`
- `supabase/functions/public-profile-media/index.ts`
- `supabase/functions/delete-account/index.ts`

No migration or Edge Function has been deployed. Public media signing and
account deletion use Supabase's Edge Function runtime-provided
`SUPABASE_SERVICE_ROLE_KEY` for server-side administration; it is never used in
the app. Supabase reserves the `SUPABASE_` secret namespace, so do not try to
create a custom secret with that name. Username reservation uses the caller's
JWT instead. Do not deploy production policies or functions without explicit
owner approval.

Before production, the owner must review and approve the migration, Edge
Functions, email delivery, callback URLs, privacy/terms copy, account deletion,
and data-retention details. See [DEPLOYMENT_PREPARATION.md](./DEPLOYMENT_PREPARATION.md)
for the reviewed deployment order and the manual Android signing process.
