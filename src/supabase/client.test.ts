import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isValidSupabaseConfig } from './configValidation';

describe('Supabase public client configuration', () => {
  it('requires an HTTPS project URL and publishable key', () => {
    assert.equal(isValidSupabaseConfig(
      'https://project-ref.supabase.co',
      'sb_publishable_public_key',
    ), true);
    assert.equal(isValidSupabaseConfig(undefined, undefined), false);
    assert.equal(isValidSupabaseConfig(
      'https://project-ref.supabase.co',
      'service_role_secret',
    ), false);
  });

  it('allows local Supabase development over localhost HTTP only', () => {
    assert.equal(isValidSupabaseConfig('http://localhost:54321', 'sb_publishable_key'), true);
    assert.equal(isValidSupabaseConfig('http://example.com', 'sb_publishable_key'), false);
  });
});
