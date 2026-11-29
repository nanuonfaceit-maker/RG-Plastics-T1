import { createHmac, randomUUID } from 'node:crypto';

const MAX_BODY_BYTES = 10_000;
const ALLOWED_TIME_WINDOWS = new Set([
  'Morning (10 AM - 1 PM)',
  'Afternoon (2 PM - 5 PM)',
  'Evening (5 PM - 9 PM)',
  'Urgent / Emergency',
]);
const ALLOWED_SOURCES = new Set(['whatsapp_booking', 'phone_callback']);

const getHeader = (request, name) => {
  const value = request.headers?.[name] ?? request.headers?.[name.toLowerCase()];
  return Array.isArray(value) ? value[0] : value;
};

const sendJson = (response, status, body) => {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  return response.status(status).json(body);
};

const normaliseText = (value, maxLength) => {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
};

const getRequestBody = (request) => {
  if (request.body && typeof request.body === 'object') return request.body;
  if (typeof request.body !== 'string') return null;
  try {
    return JSON.parse(request.body);
  } catch {
    return null;
  }
};

const isAllowedOrigin = (request) => {
  const origin = getHeader(request, 'origin');
  if (!origin) return false;

  const configuredOrigins = (process.env.LEAD_ALLOWED_ORIGINS || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  const requestHost = getHeader(request, 'x-forwarded-host') || getHeader(request, 'host');

  if (configuredOrigins.includes(origin)) return true;
  try {
    return Boolean(requestHost) && new URL(origin).host === requestHost;
  } catch {
    return false;
  }
};

const getWebhookUrl = () => {
  const value = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
};

const forwardLead = async (payload) => {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) return { configured: false, delivered: false };

  const serializedPayload = JSON.stringify(payload);
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'User-Agent': 'mikael-dental-lead-relay/1.0',
  };
  const signingSecret = process.env.LEAD_WEBHOOK_SECRET;
  if (signingSecret) {
    headers['X-Mikael-Signature'] = `sha256=${createHmac('sha256', signingSecret).update(serializedPayload).digest('hex')}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);
  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: serializedPayload,
      signal: controller.signal,
    });
    return { configured: true, delivered: webhookResponse.ok };
  } catch {
    return { configured: true, delivered: false };
  } finally {
    clearTimeout(timeoutId);
  }
};

/**
 * Vercel serverless lead relay. It holds integration secrets server-side and
 * forwards only consented scheduling data to the clinic's selected CRM/webhook.
 */
export default async function handler(request, response) {
  if (request.method === 'OPTIONS') {
    response.setHeader('Allow', 'POST, OPTIONS');
    return response.status(204).end();
  }
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST, OPTIONS');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }
  if (!isAllowedOrigin(request)) {
    return sendJson(response, 403, { error: 'Origin not allowed.' });
  }

  const contentLength = Number(getHeader(request, 'content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return sendJson(response, 413, { error: 'Request is too large.' });
  }

  const body = getRequestBody(request);
  if (!body) return sendJson(response, 400, { error: 'Invalid request body.' });

  // A filled honeypot is treated as a successful no-op so bots receive no clue.
  if (normaliseText(body.website, 200)) {
    return sendJson(response, 202, { accepted: false });
  }

  const name = normaliseText(body.name, 80);
  const phone = normaliseText(body.phone, 30).replace(/[^\d+]/g, '');
  const treatment = normaliseText(body.treatment, 120);
  const preferredDate = normaliseText(body.preferredDate, 10);
  const preferredTimeWindow = normaliseText(body.preferredTimeWindow, 60);
  const source = normaliseText(body.source, 40);
  const parsedDate = new Date(`${preferredDate}T00:00:00.000Z`);
  const hasValidDate = !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === preferredDate;

  if (
    name.length < 2 ||
    !/^\+?\d{10,15}$/.test(phone) ||
    !treatment ||
    !hasValidDate ||
    !ALLOWED_TIME_WINDOWS.has(preferredTimeWindow) ||
    !ALLOWED_SOURCES.has(source) ||
    body.contactConsent !== true
  ) {
    return sendJson(response, 400, { error: 'Please check the appointment details and consent.' });
  }

  const leadId = randomUUID();
  const payload = {
    event: 'mikael_dental.booking_requested',
    leadId,
    receivedAt: new Date().toISOString(),
    source,
    consent: { contact: true, capturedAt: new Date().toISOString() },
    lead: { name, phone, treatment, preferredDate, preferredTimeWindow },
  };
  const delivery = await forwardLead(payload);

  if (!delivery.configured || !delivery.delivered) {
    // Do not log a name, phone, or free-text detail in platform logs.
    console.error(`Mikael dental lead relay unavailable for lead ${leadId}.`);
    return sendJson(response, 503, { accepted: false });
  }

  return sendJson(response, 202, { accepted: true, leadId });
}
