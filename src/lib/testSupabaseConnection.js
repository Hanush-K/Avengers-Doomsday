import { isSupabaseConfigured, supabase } from './supabase';

/**
 * Isolated read-only connection check for Supabase.
 * Fetches at most 1 row from `theories` without mutating any data and logs
 * the required connection status message to the console.
 */
export async function testSupabaseConnection() {
  if (!isSupabaseConfigured || !supabase) {
    const configError = new Error(
      'Missing or placeholder VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.'
    );
    console.error('SUPABASE CONNECTION FAILED', configError);
    return { ok: false, data: null, error: configError };
  }

  try {
    const { data, error } = await supabase
      .from('theories')
      .select('*')
      .limit(1);

    if (error) {
      console.error('SUPABASE CONNECTION FAILED', error);
      return { ok: false, data: null, error };
    }

    console.log('SUPABASE CONNECTED SUCCESSFULLY', {
      rowCount: Array.isArray(data) ? data.length : 0,
    });
    return { ok: true, data, error: null };
  } catch (err) {
    console.error('SUPABASE CONNECTION FAILED', err);
    return { ok: false, data: null, error: err };
  }
}
