import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (request.method !== 'POST') {
    return Response.json({ error: 'method_not_allowed' }, {
      status: 405,
      headers: corsHeaders,
    });
  }

  const authorization = request.headers.get('Authorization');
  const apiKey = request.headers.get('apikey');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  if (!authorization || !apiKey || !supabaseUrl) {
    return Response.json({ error: 'unauthorized' }, {
      status: 401,
      headers: corsHeaders,
    });
  }

  const supabase = createClient(supabaseUrl, apiKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    return Response.json({ error: 'unauthorized' }, {
      status: 401,
      headers: corsHeaders,
    });
  }

  let payload: { username?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'invalid_request' }, {
      status: 400,
      headers: corsHeaders,
    });
  }

  if (typeof payload.username !== 'string') {
    return Response.json({ error: 'invalid_username' }, {
      status: 400,
      headers: corsHeaders,
    });
  }

  const { data: username, error } = await supabase.rpc('reserve_username', {
    p_username: payload.username,
  });
  if (error) {
    const knownFailures: Record<string, { status: number; error: string }> = {
      invalid_username: { status: 400, error: 'invalid_username' },
      username_unavailable: { status: 409, error: 'username_unavailable' },
      username_change_requires_review: { status: 409, error: 'username_change_requires_review' },
      authentication_required: { status: 401, error: 'unauthorized' },
    };
    const knownFailure = knownFailures[error.message];
    const failure = knownFailure ?? {
      status: 500,
      error: 'reservation_failed',
    };
    return Response.json({ error: failure.error }, {
      status: failure.status,
      headers: corsHeaders,
    });
  }

  return Response.json({ username }, { headers: corsHeaders });
});
