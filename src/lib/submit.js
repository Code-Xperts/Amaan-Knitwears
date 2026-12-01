import { forms } from '../config/site.js';

/**
 * Posts form data to the API. Resolves only when the server confirms
 * receipt (2xx + { ok: true }); otherwise throws with a readable message.
 */
export async function submitForm(endpoint, body, { timeoutMs = 30000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res;
  try {
    res = await fetch(`${forms.apiBase}${endpoint}`, {
      method: 'POST',
      body,
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
  } catch (err) {
    throw new SubmitError(
      err.name === 'AbortError'
        ? 'The request timed out. Please check your connection and try again.'
        : 'We could not reach our server. Please check your connection and try again.',
    );
  } finally {
    clearTimeout(timer);
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }

  if (res.ok && data?.ok === true) return data;

  if (res.status === 429) throw new SubmitError('Too many submissions in a short time. Please wait a few minutes and try again.');
  throw new SubmitError(data?.error || 'Your inquiry could not be sent. Please try again or contact us directly by email or phone.', data?.fieldErrors);
}

export class SubmitError extends Error {
  constructor(message, fieldErrors) {
    super(message);
    this.fieldErrors = fieldErrors ?? null;
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[0-9\s\-().]{7,20}$/;
