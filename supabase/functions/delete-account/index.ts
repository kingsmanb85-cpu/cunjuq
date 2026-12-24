import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function respond(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: corsHeaders,
  });
}

async function collectUserFiles(
  admin: ReturnType<typeof createClient>,
  folder: string,
  depth = 0,
): Promise<string[]> {
  if (depth > 8) throw new Error('storage_folder_depth_exceeded');
  const files: string[] = [];
  let offset = 0;
  for (;;) {
    const { data, error } = await admin.storage
      .from('profile-images')
      .list(folder, { limit: 100, offset });
    if (error) throw new Error('storage_list_failed');
    const entries = data ?? [];
    for (const entry of entries) {
      const path = `${folder}/${entry.name}`;
      if (entry.id === null) files.push(...await collectUserFiles(admin, path, depth + 1));
      else files.push(path);
    }
    if (entries.length < 100) break;
    offset += entries.length;
  }
  return files;
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return respond({ error: 'method_not_allowed' }, 405);

  const authorization = request.headers.get('Authorization');
  const apiKey = request.headers.get('apikey');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!authorization || !apiKey || !supabaseUrl || !serviceRoleKey) {
    return respond({ error: 'server_not_configured' }, 503);
  }

  const userClient = createClient(supabaseUrl, apiKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: { user }, error: userError } = await userClient.auth.getUser();
  if (userError || !user) return respond({ error: 'unauthorized' }, 401);

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error: deletionError } = await admin.auth.admin.deleteUser(user.id);
  if (deletionError) return respond({ error: 'account_deletion_failed' }, 500);

  try {
    const paths = await collectUserFiles(admin, user.id);
    for (let offset = 0; offset < paths.length; offset += 100) {
      const { error } = await admin.storage
        .from('profile-images')
        .remove(paths.slice(offset, offset + 100));
      if (error) throw new Error('storage_cleanup_failed');
    }
  } catch {
    console.error('Account deleted but profile image cleanup is incomplete.');
    return respond({ deleted: true, mediaCleanupComplete: false });
  }

  return respond({ deleted: true, mediaCleanupComplete: true });
});
