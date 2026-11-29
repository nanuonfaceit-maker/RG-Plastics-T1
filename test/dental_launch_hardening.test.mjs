import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import handler from '../api/leads.js';

const ORIGINAL_ENV = {
  LEAD_WEBHOOK_URL: process.env.LEAD_WEBHOOK_URL,
  LEAD_WEBHOOK_SECRET: process.env.LEAD_WEBHOOK_SECRET,
  LEAD_ALLOWED_ORIGINS: process.env.LEAD_ALLOWED_ORIGINS,
};
const originalFetch = globalThis.fetch;

const validBooking = {
  name: 'Test Patient',
  phone: '+91 98765 43210',
  treatment: 'Permanent Dental Implants',
  preferredDate: '2026-12-01',
  preferredTimeWindow: 'Morning (10 AM - 1 PM)',
  source: 'whatsapp_booking',
  contactConsent: true,
  notes: 'This deliberately must not be forwarded.',
};

const invoke = async (body, { method = 'POST', headers = {} } = {}) => {
  const response = {
    headers: {},
    statusCode: 200,
    body: undefined,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
    end() { return this; },
  };
  await handler({
    method,
    headers: {
      origin: 'https://mikaeldental.in',
      host: 'mikaeldental.in',
      ...headers,
    },
    body,
  }, response);
  return response;
};

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

describe('Mikael Dental launch hardening', () => {
  it('forwards only consented scheduling data and signs the relay payload', async () => {
    process.env.LEAD_WEBHOOK_URL = 'https://crm.example.test/mikael-leads';
    process.env.LEAD_WEBHOOK_SECRET = 'test-secret';
    let forwarded;
    globalThis.fetch = async (_url, options) => {
      forwarded = { ...options, body: JSON.parse(options.body) };
      return { ok: true };
    };

    const response = await invoke(validBooking);

    assert.equal(response.statusCode, 202);
    assert.equal(response.body.accepted, true);
    assert.equal(forwarded.body.event, 'mikael_dental.booking_requested');
    assert.equal(forwarded.body.lead.phone, '+919876543210');
    assert.equal(forwarded.body.lead.notes, undefined);
    assert.match(forwarded.headers['X-Mikael-Signature'], /^sha256=[a-f0-9]{64}$/);
  });

  it('rejects unconsented, malformed, or cross-origin requests before forwarding', async () => {
    process.env.LEAD_WEBHOOK_URL = 'https://crm.example.test/mikael-leads';
    globalThis.fetch = async () => {
      throw new Error('The relay must not forward invalid leads.');
    };

    const noConsent = await invoke({ ...validBooking, contactConsent: false });
    const crossOrigin = await invoke(validBooking, {
      headers: { origin: 'https://untrusted.example', host: 'mikaeldental.in' },
    });
    const invalidDate = await invoke({ ...validBooking, preferredDate: '2026-02-31' });

    assert.equal(noConsent.statusCode, 400);
    assert.equal(crossOrigin.statusCode, 403);
    assert.equal(invalidDate.statusCode, 400);
  });

  it('fails safely when no clinic-owned receiver is configured', async () => {
    delete process.env.LEAD_WEBHOOK_URL;
    const response = await invoke(validBooking);

    assert.equal(response.statusCode, 503);
    assert.equal(response.body.accepted, false);
  });

  it('ships canonical metadata, crawl assets, and permanent legacy redirects', async () => {
    const [html, robots, sitemap, vercelConfig] = await Promise.all([
      readFile(new URL('../index.html', import.meta.url), 'utf8'),
      readFile(new URL('../public/robots.txt', import.meta.url), 'utf8'),
      readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8'),
      readFile(new URL('../vercel.json', import.meta.url), 'utf8'),
    ]);
    const vercel = JSON.parse(vercelConfig);

    assert.match(html, /rel="canonical" href="https:\/\/mikaeldental\.in\//);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /og:title/);
    assert.match(robots, /Sitemap: https:\/\/mikaeldental\.in\/sitemap\.xml/);
    assert.match(sitemap, /https:\/\/mikaeldental\.in\//);
    assert.ok(vercel.redirects.every((redirect) => redirect.permanent === true));
    assert.ok(vercel.redirects.some((redirect) => redirect.source.includes('patel-nagar')));
  });
});
