export type LeadCaptureSource = 'whatsapp_booking' | 'phone_callback';

export interface BookingLeadCapture {
  name: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  preferredTimeWindow: string;
  source: LeadCaptureSource;
  contactConsent: true;
  website?: string;
}

declare global {
  interface Window {
    __MIKAEL_LEAD_CAPTURE_ENDPOINT__?: string;
  }
}

interface LeadCaptureResponse {
  accepted?: boolean;
  leadId?: string;
}

const getLeadCaptureEndpoint = () => {
  const configuredEndpoint = typeof window !== 'undefined'
    ? window.__MIKAEL_LEAD_CAPTURE_ENDPOINT__
    : undefined;
  return typeof configuredEndpoint === 'string' && configuredEndpoint.trim()
    ? configuredEndpoint.trim()
    : '/api/leads';
};

/**
 * Sends the minimum scheduling details to the server-side lead relay. Symptom
 * notes intentionally stay out of this payload and are only included in the
 * patient-controlled WhatsApp message.
 */
export const captureBookingLead = async (lead: BookingLeadCapture): Promise<LeadCaptureResponse> => {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(getLeadCaptureEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(lead),
      signal: controller.signal,
    });

    if (!response.ok) return { accepted: false };
    return await response.json() as LeadCaptureResponse;
  } catch {
    // WhatsApp remains the reliable fallback when the optional relay is offline.
    return { accepted: false };
  } finally {
    window.clearTimeout(timeoutId);
  }
};
