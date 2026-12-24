# Supabase Architecture

This directory contains local schema, RLS policy, Storage policy, and Edge
Function source only. Nothing here is deployed.

## Tables

- `profiles_private`: owner-only language and account settings; email and
  password remain managed by Supabase Auth.
- `public_profiles`: explicitly public identity/profile fields, with RLS that
  exposes only profiles marked public and allows owners to read their own.
  It includes professional details, skills, portfolio metadata, optional
  contacts and media paths. New profiles default to private.
- `username_reservations`: private, unique username-to-user ownership mapping;
  no direct client access.

## Username reservation

The client invokes `reserve-username` with its user session JWT. The Edge
Function verifies the user and calls the `reserve_username` PostgreSQL function
through that same user-scoped client. The SQL function checks `auth.uid()`,
validates and normalizes the username, and inserts the reservation/profile
within one database transaction. A unique constraint resolves concurrent
claims. No service-role key is used by the client or this function.

## Storage

`profile-images` is a private bucket. Object names must be rooted at the
authenticated user's UUID and uploads are restricted to image formats and 10
MB. `public-profile-media` checks that the profile is public and the object path
belongs to that user before issuing five-minute signed URLs. It uses
Supabase's runtime-provided `SUPABASE_SERVICE_ROLE_KEY` only inside the Edge
Function; that key is never used in the mobile app. The `SUPABASE_` namespace is
reserved by Supabase, so do not try to add that variable as a custom secret.
The function is local and not deployed.

## Account deletion

`delete-account` verifies the caller's JWT, deletes the Auth user so profile
rows cascade, then removes that user's profile-image objects using the
runtime-provided server-side key. If image cleanup fails after Auth deletion,
the response explicitly reports incomplete cleanup and the remaining private
objects require owner follow-up. The function is local and not deployed.

## Owner approval required

Review the schema, all RLS and Storage policies, Edge Function behavior, email
redirect configuration, and account deletion design before deploying.
