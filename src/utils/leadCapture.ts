import { AttributionData, getStoredAttribution } from './attribution';

export interface LeadSubmissionPayload {
  source: 'brochure-modal' | 'vip-registration';
  fullName: string;
  phone: string;
  plotInterest: string;
  email?: string;
  tokenId?: string;
  preferredVisitDate?: string;
  notes?: string;
}

export interface LeadWebhookBody extends LeadSubmissionPayload, AttributionData {
  pageUrl: string;
  submittedAt: string;
}

/**
 * Fires a non-blocking POST request with lead details and captured campaign
 * attribution when VITE_LEAD_WEBHOOK_URL is configured. Safely no-ops when unset
 * so client-side brochure unlock and WhatsApp handoff are never delayed or broken.
 */
export function submitLeadToEndpoint(payload: LeadSubmissionPayload): void {
  if (typeof window === 'undefined') return;

  const endpoint = (import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined)?.trim();
  if (!endpoint) return;

  const attribution = getStoredAttribution() || {};
  const body: LeadWebhookBody = {
    ...payload,
    ...attribution,
    pageUrl: window.location.href,
    submittedAt: new Date().toISOString(),
  };

  try {
    void fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {
      // Non-blocking: never interrupt PDF download or WhatsApp handoff
    });
  } catch {
    // Ignore synchronous network/CORS errors
  }
}
