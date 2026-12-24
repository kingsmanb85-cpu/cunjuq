# CUNJUQ Supabase Deployment Package

This package is prepared for review only. It has not been applied to the
project. Do not run deployment commands until the owner explicitly approves
the reviewed SQL and function behavior.

## Package contents

- `../migrations/20261224000000_initial_profile_security.sql`
  - Private account settings and public profiles.
  - Private-by-default visibility, grants, RLS, and owner-scoped Storage rules.
  - Transactional username reservation. Retrying an existing reservation
    creates any missing profile rows and invalid signup names fall back to the
    normalized username.
- `../functions/reserve-username/index.ts`
  - Requires the user's bearer token and reserves the username with that user's
    database session; maps known validation/conflict errors to stable HTTP
    status codes without returning database error details.
- `../functions/public-profile-media/index.ts`
  - Public endpoint for profiles explicitly marked public; signs only image
    paths owned by that profile. A partial batch-signing failure returns an
    error rather than a successful, incomplete result.
- `../functions/delete-account/index.ts`
  - Verifies the caller, deletes the Auth user first, then removes their private
    media. The response distinguishes complete image cleanup from a deleted
    account with cleanup still pending.
- `../config.toml`
  - Requires JWT verification for username reservation and account deletion;
    public-profile media performs its own public-profile/path checks.

The privileged functions use Supabase's runtime-provided
`SUPABASE_SERVICE_ROLE_KEY`. Supabase reserves the `SUPABASE_` namespace for
platform variables. Do not create a custom secret with that name, copy the key
into the app, or place it in GitHub or chat. The username function does not use
the service-role key.

See the official [Edge Function secrets reference](https://supabase.com/docs/guides/functions/secrets)
for the platform-provided variables and the [database migration guide](https://supabase.com/docs/guides/deployment/database-migrations).

## Dashboard review before deployment

In the existing CUNJUQ project (`qjmxtaurvzhihgcxqkrq`):

1. Under **Authentication → Sign In / Providers**, confirm Email sign-in and
   choose whether email confirmation is required.
2. Under **Authentication → URL Configuration**, set an appropriate Site URL
   and allow the exact callbacks used by the app:
   - `cunjuq://auth/login`
   - `cunjuq://auth/reset-password`
3. Confirm the Edge Function runtime provides its standard Supabase API
   variables. Never reveal or copy any service-role/secret key to verify it.
4. No manual bucket creation is required: the reviewed migration creates the
   private `profile-images` bucket and its policies.
5. Review the migration's impact and the data-deletion behavior. The account
   deletion function can report that Auth deletion succeeded while private
   media cleanup is incomplete; those remaining objects then need owner
   follow-up.

## CLI deployment sequence — only after approval

Run these commands from the repository root in an owner-controlled terminal.
They are instructions, not authorization to deploy.

```bash
npx supabase --version
npx supabase login
npx supabase link --project-ref qjmxtaurvzhihgcxqkrq
npx supabase db push --dry-run
```

Inspect the dry-run output and ensure it contains only the reviewed migration.
If the project contains unexpected remote migrations or schema changes, stop
and reconcile them before proceeding. The project database password should be
entered only into the CLI's secure prompt if requested, never in the command,
repository, or chat.

After separate explicit approval to apply the database migration:

```bash
npx supabase db push
```

Then, only after separate explicit approval to deploy functions, deploy each
function individually:

```bash
npx supabase functions deploy reserve-username --project-ref qjmxtaurvzhihgcxqkrq
npx supabase functions deploy public-profile-media --project-ref qjmxtaurvzhihgcxqkrq
npx supabase functions deploy delete-account --project-ref qjmxtaurvzhihgcxqkrq
```

The CLI reads each function's JWT setting from `supabase/config.toml`. Do not
add `--no-verify-jwt` to the username or deletion function. The public media
function is intentionally configured without gateway JWT enforcement and
validates its request/profile/path itself.

## Post-deployment verification

Use a non-production test account and verify, without logging credentials:

1. A profile row is private by default and is not returned to an anonymous
   client; its owner can read and update it.
2. Two concurrent requests for one username yield one owner, and a retry for
   that same owner is idempotent and ensures profile rows exist.
3. An anonymous client can read only a profile explicitly marked public.
4. Private Storage reads/uploads/deletes are constrained to the authenticated
   user's UUID folder. The public-media function returns signed URLs only for
   public profile paths; a simulated partial signing error must fail the whole
   response.
5. Account deletion removes the Auth account and profile; verify the function
   reports whether private media cleanup completed.
6. Confirm Auth confirmation and password recovery links return to the
   configured app routes.

Do not test deletion with an account containing data that must be retained.
The deployment has not been run and these hosted behaviors remain unverified.
