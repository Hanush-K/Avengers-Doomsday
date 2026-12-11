const BROWSER_ID_STORAGE_KEY = 'dooms_forum_browser_id';
let fallbackSessionBrowserId = null;

function generateRandomId() {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }

  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.getRandomValues === 'function'
  ) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  return `anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * Retrieves or generates a persistent random browser identifier in localStorage
 * for one-like-per-browser tracking across visits.
 */
export function getOrCreateBrowserId() {
  try {
    const existing = window.localStorage.getItem(BROWSER_ID_STORAGE_KEY);
    if (existing && existing.trim()) {
      return existing;
    }

    const created = generateRandomId();
    window.localStorage.setItem(BROWSER_ID_STORAGE_KEY, created);
    return created;
  } catch {
    if (!fallbackSessionBrowserId) {
      fallbackSessionBrowserId = generateRandomId();
    }
    return fallbackSessionBrowserId;
  }
}
