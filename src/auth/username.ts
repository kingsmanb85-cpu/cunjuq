import { getSupabaseClient } from '../supabase/client';
import { normalizeUsername } from './validation';

export async function reserveUsername(username: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase is not configured.');

  const { data, error } = await supabase.functions.invoke('reserve-username', {
    body: { username: normalizeUsername(username) },
  });

  if (error) throw error;
  if (typeof data?.username !== 'string') {
    throw new Error('Username reservation returned an invalid response.');
  }
  return data.username;
}
