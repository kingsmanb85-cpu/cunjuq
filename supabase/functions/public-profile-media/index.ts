import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function respond(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status, headers: corsHeaders });
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return respond({ error: 'method_not_allowed' }, 405);

  let payload: { username?: unknown };
  try {
    payload = await request.json();
  } catch {
    return respond({ error: 'invalid_request' }, 400);
  }
  if (typeof payload.username !== 'string' || !/^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/.test(payload.username)) {
    return respond({ error: 'invalid_username' }, 400);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) return respond({ error: 'server_not_configured' }, 503);

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: profile, error } = await admin
    .from('public_profiles')
    .select('user_id,avatar_path,cover_path,portfolio')
    .eq('username', payload.username)
    .eq('is_public', true)
    .maybeSingle();
  if (error) return respond({ error: 'profile_lookup_failed' }, 500);
  if (!profile) return respond({ error: 'profile_unavailable' }, 404);

  const portfolio = Array.isArray(profile.portfolio) ? profile.portfolio : [];
  const paths = [
    profile.avatar_path,
    profile.cover_path,
    ...portfolio.map((item) =>
      typeof item === 'object' && item !== null && 'imagePath' in item && typeof item.imagePath === 'string'
        ? item.imagePath
        : null
    ),
  ].filter((path): path is string =>
    typeof path === 'string' &&
    path.startsWith(`${profile.user_id}/`) &&
    /\.(jpe?g|png|webp)$/i.test(path)
  );
  const uniquePaths = [...new Set(paths)].slice(0, 20);
  if (uniquePaths.length === 0) return respond({ media: {} });

  const { data: signed, error: signingError } = await admin.storage
    .from('profile-images')
    .createSignedUrls(uniquePaths, 300);
  if (signingError || !signed) return respond({ error: 'media_signing_failed' }, 500);
  if (signed.length !== uniquePaths.length) return respond({ error: 'media_signing_failed' }, 502);

  const media: Record<string, string> = {};
  for (const item of signed) {
    if (item.error || !item.path || !item.signedUrl) {
      return respond({ error: 'media_signing_failed' }, 502);
    }
    media[item.path] = item.signedUrl;
  }
  return respond({ media });
});
