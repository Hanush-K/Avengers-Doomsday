import { isSupabaseConfigured, supabase } from '../lib/supabase';

function assertSupabaseClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.'
    );
  }
}

async function parseEdgeFunctionError(error, fallbackMessage) {
  let status = null;
  let message = error?.message || fallbackMessage;

  const response = error?.context;
  if (response && typeof response.status === 'number') {
    status = response.status;
    try {
      const cloned = response.clone();
      const text = await cloned.text();
      if (text) {
        try {
          const parsed = JSON.parse(text);
          if (parsed?.error) {
            message = parsed.error;
          } else if (parsed?.message) {
            message = parsed.message;
          }
        } catch {
          message = text;
        }
      }
    } catch {
      // Ignore response read failure and keep default message
    }
  }

  return { status, message };
}

/**
 * Fetches all theories from `theories` and aggregates like counts + current
 * browser's liked theory IDs from `theory_likes`.
 */
export async function fetchTheoriesWithLikes(browserId) {
  assertSupabaseClient();

  const [theoriesResult, likesResult] = await Promise.all([
    supabase
      .from('theories')
      .select('id, author_name, is_anonymous, title, content, created_at')
      .order('created_at', { ascending: false }),
    supabase.from('theory_likes').select('theory_id, browser_id'),
  ]);

  if (theoriesResult.error) {
    throw new Error(
      theoriesResult.error.message || 'Failed to fetch theories from Supabase.'
    );
  }

  if (likesResult.error) {
    throw new Error(
      likesResult.error.message || 'Failed to fetch theory likes from Supabase.'
    );
  }

  const likesByTheoryId = new Map();
  const likedTheoryIds = new Set();

  for (const row of likesResult.data ?? []) {
    if (!row?.theory_id) continue;
    likesByTheoryId.set(
      row.theory_id,
      (likesByTheoryId.get(row.theory_id) ?? 0) + 1
    );
    if (browserId && row.browser_id === browserId) {
      likedTheoryIds.add(row.theory_id);
    }
  }

  const theories = (theoriesResult.data ?? []).map((theory) => ({
    id: theory.id,
    title: theory.title,
    content: theory.content,
    author_name: theory.author_name,
    is_anonymous: Boolean(theory.is_anonymous),
    created_at: theory.created_at,
    likes_count: likesByTheoryId.get(theory.id) ?? 0,
  }));

  return { theories, likedTheoryIds };
}

/**
 * Inserts a new theory record into Supabase `theories`.
 * Sets `author_name = null` and `is_anonymous = true` when anonymous posting is enabled.
 */
export async function createTheory({ authorName, isAnonymous, title, content }) {
  assertSupabaseClient();

  const cleanTitle = title?.trim() ?? '';
  const cleanContent = content?.trim() ?? '';
  const cleanAuthor = authorName?.trim() ?? '';

  if (!isAnonymous && !cleanAuthor) {
    throw new Error('Author name is required when posting non-anonymously.');
  }
  if (!cleanTitle) {
    throw new Error('Theory title is required.');
  }
  if (!cleanContent) {
    throw new Error('Theory content is required.');
  }

  const payload = {
    title: cleanTitle,
    content: cleanContent,
    is_anonymous: Boolean(isAnonymous),
    author_name: isAnonymous ? null : cleanAuthor,
  };

  const { data, error } = await supabase
    .from('theories')
    .insert([payload])
    .select('id, author_name, is_anonymous, title, content, created_at')
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to submit theory to Supabase.');
  }

  return {
    ...data,
    likes_count: 0,
  };
}

/**
 * Records a single like for `(theory_id, browser_id)` in `theory_likes`.
 * Handles unique-constraint collisions (`23505`) cleanly without throwing an unhandled error.
 */
export async function likeTheory({ theoryId, browserId }) {
  assertSupabaseClient();

  if (!theoryId) {
    throw new Error('Theory ID is required to submit a like.');
  }
  if (!browserId) {
    throw new Error('Browser identifier is missing.');
  }

  const { error } = await supabase
    .from('theory_likes')
    .insert([{ theory_id: theoryId, browser_id: browserId }]);

  if (error) {
    if (error.code === '23505') {
      return { status: 'duplicate' };
    }
    throw new Error(error.message || 'Failed to save like to Supabase.');
  }

  return { status: 'inserted' };
}

/**
 * Verifies the admin password server-side via the `admin-delete-theory` Edge Function
 * without deleting any record.
 */
export async function verifyAdminPassword(adminPassword) {
  assertSupabaseClient();

  if (!adminPassword || !adminPassword.trim()) {
    throw new Error('Please enter the admin password.');
  }

  const { data, error } = await supabase.functions.invoke(
    'admin-delete-theory',
    {
      body: { action: 'verify', adminPassword },
    }
  );

  if (error) {
    const { status, message } = await parseEdgeFunctionError(
      error,
      'Unable to verify admin password.'
    );

    // Compatibility with deployments that validate password before requiring theoryId
    if (
      status === 400 &&
      /theoryid|theory_id|missing.*id|uuid/i.test(message)
    ) {
      return { verified: true };
    }

    const err = new Error(
      status === 401 || status === 403
        ? 'Incorrect admin password.'
        : message
    );
    err.status = status;
    throw err;
  }

  if (data?.verified || data?.ok) {
    return { verified: true };
  }

  throw new Error('Admin verification did not succeed.');
}

/**
 * Deletes a theory server-side via the `admin-delete-theory` Edge Function.
 * Associated rows in `theory_likes` are removed by database cascade.
 */
export async function deleteTheoryAsAdmin({ theoryId, adminPassword }) {
  assertSupabaseClient();

  if (!theoryId) {
    throw new Error('Theory ID is required for deletion.');
  }
  if (!adminPassword) {
    throw new Error('Admin password is required.');
  }

  const { data, error } = await supabase.functions.invoke(
    'admin-delete-theory',
    {
      body: { theoryId, adminPassword },
    }
  );

  if (error) {
    const { status, message } = await parseEdgeFunctionError(
      error,
      'Failed to delete theory.'
    );
    const err = new Error(
      status === 401 || status === 403
        ? 'Invalid admin password. Please unlock admin mode again.'
        : message
    );
    err.status = status;
    throw err;
  }

  return data;
}
