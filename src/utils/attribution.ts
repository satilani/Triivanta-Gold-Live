const ATTRIBUTION_STORAGE_KEY = 'tg_attribution_v1';

const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type AttributionData = Partial<Record<AttributionKey, string>>;

/**
 * Reads campaign attribution parameters from the current URL query string
 * and persists them into sessionStorage when at least one parameter exists.
 */
export function captureAttribution(): AttributionData | null {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const incoming: AttributionData = {};

    for (const key of ATTRIBUTION_KEYS) {
      const value = params.get(key)?.trim();
      if (value) {
        incoming[key] = value.slice(0, 120);
      }
    }

    if (Object.keys(incoming).length > 0) {
      const existing = getStoredAttribution() || {};
      const merged: AttributionData = { ...existing, ...incoming };
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
      return merged;
    }

    return getStoredAttribution();
  } catch {
    return null;
  }
}

export function getStoredAttribution(): AttributionData | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AttributionData;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Formats a compact attribution line for pre-filled WhatsApp enquiries.
 * Example: "\n[Ref: google / sultanpur-launch / Cj0KCQ...]"
 */
export function formatAttributionLine(): string {
  const data = getStoredAttribution();
  if (!data) return '';

  const parts: string[] = [];
  const primary = data.utm_source || data.utm_medium;
  if (primary) parts.push(primary);
  if (data.utm_campaign) parts.push(data.utm_campaign);
  const clickId = data.gclid || data.fbclid || data.utm_content || data.utm_term;
  if (clickId) parts.push(clickId);

  if (parts.length === 0) return '';
  return `\n[Ref: ${parts.join(' / ')}]`;
}
