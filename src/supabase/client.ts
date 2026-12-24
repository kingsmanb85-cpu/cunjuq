import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isValidSupabaseConfig } from './configValidation';
import { authStorage } from './authStorage';

export { isValidSupabaseConfig } from './configValidation';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const supabasePublishableKey =
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

export function isSupabaseConfigured() {
  return isValidSupabaseConfig(supabaseUrl, supabasePublishableKey);
}

let client: SupabaseClient | null = null;

export function getSupabaseClient() {
  if (!isSupabaseConfigured() || !supabaseUrl || !supabasePublishableKey) {
    return null;
  }

  if (!client) {
    client = createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        storage: authStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }

  return client;
}
