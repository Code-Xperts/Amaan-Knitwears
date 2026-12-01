import { z } from 'zod';

/** Strips control characters (keeps newlines/tabs) and trims. */
// oxlint-disable-next-line no-control-regex
const clean = (s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
const text = (min, max, msg) => z.string().default('').transform(clean).pipe(z.string().min(min, msg).max(max, `Use ${max} characters or fewer`));
const optionalText = (max) => z.string().optional().default('').transform(clean).pipe(z.string().max(max, `Use ${max} characters or fewer`));

const email = z.string().default('').transform(clean).pipe(z.email('Enter a valid email address').max(254));
const phone = z.string().default('').transform(clean).pipe(z.string().regex(/^\+?[0-9\s\-().]{7,20}$/, 'Enter a valid phone number'));
const consent = z.literal('true', { error: 'Consent is required' });

const IT_SERVICE = 'software-development';
const SERVICES = ['yarn-dyeing', 'fabric-dyeing', 'fibre-dyeing', 'colour-matching', 'textile-finishing', 'custom-solutions', IT_SERVICE, 'other'];
const MATERIALS = ['Yarn', 'Fabric', 'Fibre', 'Other'];

export const quoteSchema = z.object({
  fullName: text(2, 100, 'Enter your full name'),
  companyName: text(2, 150, 'Enter your company name'),
  email,
  phone,
  country: text(2, 80, 'Enter your country'),
  service: z.enum(SERVICES, { error: 'Select a valid service' }),
  material: z.enum([...MATERIALS, ''], { error: 'Select a valid material' }).optional().default(''),
  quantity: optionalText(100),
  deliveryDate: z
    .string()
    .optional()
    .default('')
    .refine((v) => v === '' || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))), 'Enter a valid date'),
  requirements: text(20, 3000, 'Add a few more details (at least 20 characters)'),
  consent,
}).superRefine((d, ctx) => {
  // Material type applies to textile processing, not to IT / software inquiries
  if (d.service !== IT_SERVICE && !d.material) ctx.addIssue({ code: 'custom', path: ['material'], message: 'Select the material type' });
});

export const contactSchema = z.object({
  name: text(2, 100, 'Enter your name'),
  email,
  phone: z
    .string()
    .optional()
    .default('')
    .transform(clean)
    .refine((v) => v === '' || /^\+?[0-9\s\-().]{7,20}$/.test(v), 'Enter a valid phone number'),
  message: text(10, 2000, 'Add a short message'),
  consent,
});

export function flattenErrors(error) {
  const out = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

/**
 * Honeypot + timing check. Returns true when the submission looks automated.
 * Humans take more than ~3 s to fill a form; stale forms (> 24 h) are refused too.
 */
export function spamCheck(body) {
  if (body.website) return true;
  const started = Number(body.startedAt);
  if (!Number.isFinite(started)) return true;
  const elapsed = Date.now() - started;
  return elapsed < 3000 || elapsed > 24 * 60 * 60 * 1000;
}

/** Identifies allowed attachment types from magic bytes, not from the client-supplied name or MIME. */
export function detectFileType(buf) {
  if (!buf || buf.length < 12) return null;
  const hex = buf.subarray(0, 12).toString('hex');
  if (hex.startsWith('25504446')) return { ext: 'pdf', mime: 'application/pdf' };
  if (hex.startsWith('89504e470d0a1a0a')) return { ext: 'png', mime: 'image/png' };
  if (hex.startsWith('ffd8ff')) return { ext: 'jpg', mime: 'image/jpeg' };
  if (hex.startsWith('52494646') && buf.subarray(8, 12).toString('ascii') === 'WEBP') return { ext: 'webp', mime: 'image/webp' };
  return null;
}
