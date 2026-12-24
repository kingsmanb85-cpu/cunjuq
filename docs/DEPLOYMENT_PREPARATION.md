# CUNJUQ Deployment Preparation

Local runbook only. No Supabase migration/function was deployed, no GitHub
workflow was run, no commit or push was made, and nothing was published to
Google Play.

## Supabase deployment

The reviewable package is in [`supabase/deployment/`](../supabase/deployment/)
and comprises the migration, three Edge Functions, and
[`config.toml`](../supabase/config.toml). The review found and locally corrected:

1. Username reservation now repairs missing profile rows on idempotent retry
   and uses a valid fallback name if signup metadata is absent or out of range.
2. Account deletion deletes Auth first. If subsequent private-image cleanup
   fails, the response explicitly reports the account is deleted but cleanup
   is incomplete; the app tells the user to contact the app owner.
3. Public-media signing now rejects incomplete batches instead of silently
   returning a partial success.

See the package README for dashboard review, exact CLI commands, and
post-deployment test steps. These commands require owner review and explicit
approval; do not run them before then.

Supabase automatically supplies platform Edge Function variables, including
the legacy `SUPABASE_SERVICE_ROLE_KEY`. The `SUPABASE_` namespace is reserved,
so do not try to create that variable as a custom secret. The key must remain
server-side and must never be shown in logs, the app, GitHub, or chat.

## Android build workflows

- [`android-build.yml`](../.github/workflows/android-build.yml) is
  `workflow_dispatch` only and creates a debug APK artifact without requiring
  an upload keystore.
- [`android-release.yml`](../.github/workflows/android-release.yml) is also
  manual-only. It requires the user to check `confirm_signed_aab`, and uses the
  `android-release` GitHub Environment before creating a signed AAB artifact.
  It does **not** upload or publish to Google Play.
- [`ci.yml`](../.github/workflows/ci.yml) runs checks on pull requests and
  pushes to `main`. It does not publish artifacts to Play.

The project identity is `com.cunjuq.app`, version `1.0.0`, versionCode `1`.
Expo prebuild plus the Gradle release-signing transformation were validated
locally against the generated Gradle file. A Gradle APK/AAB build has not run:
the current workspace lacks the Android SDK and `adb`.

### Prepare an upload keystore securely

On a trusted machine with Java `keytool`, run this command and enter passwords
and certificate identity only at its prompts:

```bash
keytool -genkeypair -v \
  -keystore cunjuq-upload.jks \
  -storetype JKS \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias cunjuq-upload
```

Use an owner-chosen certificate identity; do not invent an organization or
address. Keep multiple protected backups of the keystore and passwords. Loss
of the upload key can block future updates. Never commit the keystore or put
its password on a command line.

In the public GitHub repository, create **Settings → Environments →
New environment** named `android-release`. Configure the owner as a required
reviewer before adding signing secrets. Add these environment **secrets**:

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS` (the alias chosen at key generation)
- `ANDROID_KEY_PASSWORD`

To send the encoded keystore directly to GitHub without printing its contents,
the authenticated GitHub CLI can read it from a pipe:

```bash
base64 -w 0 cunjuq-upload.jks | gh secret set ANDROID_KEYSTORE_BASE64 \
  --env android-release \
  --repo kingsmanb85-cpu/cunjuq
```

Add the other three values through the environment's **Secrets** UI. Never
paste credentials into chat or workflow files. Add these **Actions
variables** at repository or `android-release` environment scope:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

They are public client configuration, not service-role secrets. The signed AAB
workflow reads the environment's protected secrets only after environment
approval. GitHub Actions artifacts expire after 14 days.

After the changes are approved and available on the chosen branch:

1. In **Actions → Android test APK → Run workflow**, select the branch and run.
   Download `cunjuq-android-test-apk` and install the debug APK on a test
   device.
2. For a signed bundle, run **Actions → Android signed AAB artifact → Run
   workflow**, check `confirm_signed_aab`, approve the protected environment,
   and download `cunjuq-android-signed-aab`.
3. Inspect the artifact and test the app. A Play Console upload is a separate
   step requiring explicit owner approval.

No EAS project, EAS token, or Google Play publishing credential is used by
these workflows.

## Legal and privacy readiness

The in-app Terms and Privacy screen is a draft and is not release-ready. Do not
publish it or present the current draft as a final policy. Before public
distribution, the owner must provide or decide:

- The legal operator's full individual or registered entity name and role as
  service operator/data controller.
- The country of establishment, operating address suitable for legal notices,
  governing jurisdiction, and any required business registration details.
- A monitored privacy/data-protection contact email and a separate support
  contact channel; these must be real and accessible to users.
- The intended countries/regions and age eligibility, including whether minors
  may use the service and any required consent process.
- Accurate data inventory and purposes: Auth email, name/username, optional
  biography/location/contact fields, skills/history/portfolio, images, and
  relevant operational logs.
- Retention periods for active accounts, account-deletion requests, backups,
  security logs, and orphaned private media; explain legally required retention
  and deletion timing.
- Supabase's role as a service provider, applicable subprocessors, processing
  locations/international transfers, and the owner's selected project region.
- User rights/request handling, complaint route, security-incident contact,
  and whether any analytics, diagnostics, or other data collection will be
  enabled before release.
- How users can request account/data deletion outside the app. Because the app
  permits account creation, Google Play requires both an in-app deletion path
  and a web resource where users can request account and associated-data
  deletion. The current app deletion operation also requires the un-deployed
  Edge Function. See [Google Play's account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111).
- Stable public HTTPS URLs for the final Privacy Policy, Terms, and web account
  deletion request page, plus the policy effective date.

After those owner decisions, obtain jurisdiction-appropriate legal review and
update the in-app copy and public URLs. Complete the Play Console Data safety
and account-deletion disclosures consistently with the actual deployed
behavior. This runbook is not legal advice.

## Remaining approval gates

### Completed locally

- Supabase migration and Edge Function review; three confirmed reliability
  defects corrected locally.
- Supabase deployment sequence documented without executing it.
- Test APK and signed AAB workflows are separated and manual-only.
- Android release signing transformation verified against Expo-generated
  Gradle configuration.
- Legal and privacy owner-information requirements identified; no legal facts
  or credentials were invented.

### Requires owner input

- Decide legal operator identity, jurisdiction, contact channels, age policy,
  data retention, and public policy/deletion URLs.
- Confirm Auth email-confirmation behavior, redirect URL choices, project
  region, and secure upload-keystore creation/backup.
- Configure GitHub Actions variables and `android-release` environment after
  the repository changes are approved and available in GitHub.

### Requires explicit approval

- Apply the Supabase migration.
- Deploy each Edge Function.
- Run GitHub Actions builds once workflow changes are available remotely.
- Upload any AAB to Google Play or publish any build.
- Commit or push these local changes.
