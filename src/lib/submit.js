import { contact } from '../config/site.js';

/**
 * The site has no backend: a valid form is turned into a pre-filled email
 * that opens in the visitor's own email app. Nothing is sent from the website.
 */
export function buildMailto(subject, rows) {
  const body = rows
    .filter(([, v]) => v)
    .map(([label, v]) => (String(v).includes('\n') ? `${label}:\n${v}` : `${label}: ${v}`))
    .join('\n');
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[0-9\s\-().]{7,20}$/;
