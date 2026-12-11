import { createClient } from 'jsr:@supabase/supabase-js@2';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isOriginAllowed(origin) {
  if (!origin) return false;

  // Allow localhost / 127.0.0.1 origins for local Vite development
  try {
    const parsed = new URL(origin);
    if (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    ) {
      return true;
    }
  } catch {
    return false;
  }

  // Restrict production origins via comma-separated ALLOWED_ORIGINS secret
  const configured = (Deno.env.get('ALLOWED_ORIGINS') ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  return configured.includes(origin);
}

function buildCorsHeaders(origin) {
  const allowedOrigin = isOriginAllowed(origin) ? origin : '';
  return {
    ...(allowedOrigin ? { 'Access-Control-Allow-Origin': allowedOrigin } : {}),
    'Access-Control-Allow-Headers':
      'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

function jsonResponse(body, status, corsHeaders, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
  });
}

async function sha256Bytes(value) {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return new Uint8Array(digest);
}

async function sha256Hex(value) {
  const bytes = await sha256Bytes(value);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function verifyPasswordConstantTime(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string') {
    return false;
  }
  const [a, b] = await Promise.all([sha256Bytes(provided), sha256Bytes(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0 && provided.length > 0 && expected.length > 0;
}

function extractClientIp(req) {
  const cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return 'unknown-ip';
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') ?? '';
  const corsHeaders = buildCorsHeaders(origin);

  if (req.method === 'OPTIONS') {
    if (origin && !isOriginAllowed(origin)) {
      return new Response('Forbidden origin', { status: 403, headers: corsHeaders });
    }
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (origin && !isOriginAllowed(origin)) {
    return jsonResponse({ error: 'Origin not allowed' }, 403, corsHeaders);
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405, corsHeaders);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const expectedPassword = Deno.env.get('ADMIN_DELETE_PASSWORD');

  if (!supabaseUrl || !serviceRoleKey || !expectedPassword) {
    return jsonResponse(
      { error: 'Server configuration is incomplete.' },
      500,
      corsHeaders
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400, corsHeaders);
  }

  const adminPassword =
    typeof body?.adminPassword === 'string' ? body.adminPassword : '';
  const action = body?.action === 'verify' ? 'verify' : 'delete';
  const theoryId =
    typeof body?.theoryId === 'string' ? body.theoryId.trim() : '';

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  // Persistent, concurrency-safe rate-limit check keyed by hashed client IP
  const attemptKey = await sha256Hex(`admin-delete:${extractClientIp(req)}`);
  const { data: preCheck, error: preCheckError } = await supabaseAdmin.rpc(
    'consume_admin_auth_attempt',
    {
      p_attempt_key: attemptKey,
      p_action: 'check',
    }
  );

  if (preCheckError) {
    return jsonResponse(
      { error: 'Unable to verify rate limit state.' },
      500,
      corsHeaders
    );
  }

  const currentLimit = Array.isArray(preCheck) ? preCheck[0] : preCheck;
  if (currentLimit?.is_locked) {
    return jsonResponse(
      {
        error: `Too many failed admin attempts. Please try again in ${currentLimit.retry_after_seconds} seconds.`,
      },
      429,
      corsHeaders,
      { 'Retry-After': String(currentLimit.retry_after_seconds) }
    );
  }

  const isPasswordValid = await verifyPasswordConstantTime(
    adminPassword,
    expectedPassword
  );

  if (!isPasswordValid) {
    const { data: failResult } = await supabaseAdmin.rpc(
      'consume_admin_auth_attempt',
      {
        p_attempt_key: attemptKey,
        p_action: 'fail',
      }
    );
    const limitAfterFail = Array.isArray(failResult) ? failResult[0] : failResult;

    if (limitAfterFail?.is_locked) {
      return jsonResponse(
        {
          error: `Too many failed admin attempts. Locked for ${limitAfterFail.retry_after_seconds} seconds.`,
        },
        429,
        corsHeaders,
        { 'Retry-After': String(limitAfterFail.retry_after_seconds) }
      );
    }

    return jsonResponse({ error: 'Invalid admin password.' }, 401, corsHeaders);
  }

  // Clear failure counter on valid password
  await supabaseAdmin.rpc('consume_admin_auth_attempt', {
    p_attempt_key: attemptKey,
    p_action: 'reset',
  });

  if (action === 'verify') {
    return jsonResponse({ ok: true, verified: true }, 200, corsHeaders);
  }

  if (!UUID_REGEX.test(theoryId)) {
    return jsonResponse(
      { error: 'A valid theoryId UUID is required.' },
      400,
      corsHeaders
    );
  }

  const { data: deleted, error: deleteError } = await supabaseAdmin
    .from('theories')
    .delete()
    .eq('id', theoryId)
    .select('id')
    .maybeSingle();

  if (deleteError) {
    return jsonResponse(
      { error: 'Failed to delete theory.' },
      500,
      corsHeaders
    );
  }

  if (!deleted) {
    return jsonResponse({ error: 'Theory not found.' }, 404, corsHeaders);
  }

  return jsonResponse(
    { ok: true, deletedId: deleted.id },
    200,
    corsHeaders
  );
});
