-- Persistent, concurrency-safe rate limiting table & atomic RPC for admin-delete-theory.
-- Run this in Supabase Dashboard -> SQL Editor before deploying the updated Edge Function.

CREATE TABLE IF NOT EXISTS public.admin_auth_attempts (
  attempt_key TEXT PRIMARY KEY,
  failed_count INTEGER NOT NULL DEFAULT 0,
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  locked_until TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Keep RLS enabled with NO public policies; only service_role (Edge Function) accesses this table.
ALTER TABLE public.admin_auth_attempts ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.consume_admin_auth_attempt(
  p_attempt_key TEXT,
  p_action TEXT, -- 'check' | 'fail' | 'reset'
  p_max_attempts INTEGER DEFAULT 5,
  p_window_seconds INTEGER DEFAULT 900,
  p_lockout_seconds INTEGER DEFAULT 900
)
RETURNS TABLE (
  is_locked BOOLEAN,
  retry_after_seconds INTEGER,
  failed_count INTEGER
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ := NOW();
  v_row public.admin_auth_attempts%ROWTYPE;
  v_window INTERVAL := make_interval(secs => p_window_seconds);
  v_lockout INTERVAL := make_interval(secs => p_lockout_seconds);
BEGIN
  -- Ensure row exists atomically and lock it for the duration of this transaction
  INSERT INTO public.admin_auth_attempts (attempt_key, failed_count, window_started_at, updated_at)
  VALUES (p_attempt_key, 0, v_now, v_now)
  ON CONFLICT (attempt_key) DO NOTHING;

  SELECT *
  INTO v_row
  FROM public.admin_auth_attempts
  WHERE attempt_key = p_attempt_key
  FOR UPDATE;

  -- Reset expired lockout/window
  IF v_row.locked_until IS NOT NULL AND v_row.locked_until <= v_now THEN
    v_row.locked_until := NULL;
    v_row.failed_count := 0;
    v_row.window_started_at := v_now;
  ELSIF v_row.window_started_at + v_window <= v_now AND v_row.locked_until IS NULL THEN
    v_row.failed_count := 0;
    v_row.window_started_at := v_now;
  END IF;

  IF p_action = 'reset' THEN
    UPDATE public.admin_auth_attempts
    SET failed_count = 0,
        window_started_at = v_now,
        locked_until = NULL,
        updated_at = v_now
    WHERE attempt_key = p_attempt_key;

    RETURN QUERY SELECT FALSE, 0, 0;
    RETURN;
  END IF;

  -- If currently locked, return remaining seconds without extending window
  IF v_row.locked_until IS NOT NULL AND v_row.locked_until > v_now THEN
    RETURN QUERY
      SELECT TRUE,
             GREATEST(1, CEIL(EXTRACT(EPOCH FROM (v_row.locked_until - v_now)))::INTEGER),
             v_row.failed_count;
    RETURN;
  END IF;

  IF p_action = 'fail' THEN
    v_row.failed_count := v_row.failed_count + 1;
    IF v_row.failed_count >= p_max_attempts THEN
      v_row.locked_until := v_now + v_lockout;
    END IF;

    UPDATE public.admin_auth_attempts
    SET failed_count = v_row.failed_count,
        window_started_at = v_row.window_started_at,
        locked_until = v_row.locked_until,
        updated_at = v_now
    WHERE attempt_key = p_attempt_key;

    IF v_row.locked_until IS NOT NULL THEN
      RETURN QUERY
        SELECT TRUE,
               GREATEST(1, CEIL(EXTRACT(EPOCH FROM (v_row.locked_until - v_now)))::INTEGER),
               v_row.failed_count;
      RETURN;
    END IF;
  END IF;

  RETURN QUERY SELECT FALSE, 0, v_row.failed_count;
END;
$$;

REVOKE ALL ON FUNCTION public.consume_admin_auth_attempt(TEXT, TEXT, INTEGER, INTEGER, INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.consume_admin_auth_attempt(TEXT, TEXT, INTEGER, INTEGER, INTEGER) TO service_role;
