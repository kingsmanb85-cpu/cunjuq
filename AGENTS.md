# CUNJUQ Coding Agent Instructions

## Mandatory workflow

- Read `README.md` and this file before changing code.
- Follow the approved ten-phase development plan.
- Preserve user media and the complete approved founder story.
- Do not invent credentials, Supabase configuration or deployment status.
- Do not claim live database or Edge Function integration until the owner
  approves and the relevant artifacts are deployed.
- Do not publish or submit to Google Play without explicit owner approval.

## Architecture

- Use Expo SDK 58-compatible Expo modules and Expo Router.
- Routes live in `app/`; reusable code lives in `src/`.
- Use strict TypeScript and the centralized theme and localization resources.
- Keep route components focused and extract reusable UI into `src/components/`.
- Use `npx expo install <package>` for Expo SDK-compatible native dependencies.
- Native `ios/` and `android/` directories are generated with Expo continuous
  native generation; configure native behavior in `app.json`.

## Engineering rules

- Keep interface copy in `src/locales.ts`; do not hardcode new interface text.
- Separate public and private profile data.
- Never place Supabase secret/service-role keys in the application.
- Never disable or bypass PostgreSQL Row Level Security or Storage policies.
- Never create fake authentication or pretend that Supabase is configured.
- Add focused tests when implementing authentication and profile behavior.
- Run `npm run typecheck` and Android export before reporting a phase complete.

## Phase boundaries

Phase 2 is the approved UI foundation. Phase 3 contains Supabase Auth screens,
client/session persistence and local schema/Edge Function artifacts. Profile,
discovery and game screens are now prepared locally. Do not claim live profile
or Edge Function integration until the owner approves and deploys the relevant
artifacts.
