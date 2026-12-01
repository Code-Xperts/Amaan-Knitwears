/**
 * Amaan Knitwears: inquiry API + production static server.
 *
 *  POST /api/quote    multipart/form-data (optional attachment)
 *  POST /api/contact  multipart/form-data
 *  GET  /api/health
 *
 * An inquiry is only acknowledged ({ ok: true }) after the email has been
 * accepted by the SMTP server. If mail is not configured, the API answers 503,
 * so the website never shows a false success.
 */
import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import multer from 'multer';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMailConfigured, sendInquiryMail } from './mailer.js';
import { contactSchema, detectFileType, flattenErrors, quoteSchema, spamCheck } from './validation.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 8787;
const MAX_MB = Number(process.env.MAX_ATTACHMENT_MB) || 10;
const IS_PROD = process.env.NODE_ENV === 'production';

const app = express();
app.disable('x-powered-by');
// Behind a reverse proxy / load balancer (Nginx, Render, Railway…), set TRUST_PROXY=1 so rate limiting sees real client IPs.
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);

/* ── Security headers ─────────────────────────────────────────────────────── */
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'"],
        'style-src': ["'self'", "'unsafe-inline'"], // inline style attributes used by animations
        'img-src': ["'self'", 'data:'],
        'font-src': ["'self'"],
        'connect-src': ["'self'"],
        'frame-src': ['https://www.google.com', 'https://maps.google.com'],
        'form-action': ["'self'"],
        'frame-ancestors': ["'none'"],
        'object-src': ["'none'"],
        'base-uri': ["'self'"],
        'upgrade-insecure-requests': IS_PROD ? [] : null,
      },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    hsts: IS_PROD ? { maxAge: 31536000, includeSubDomains: true } : false,
  }),
);
app.use((_req, res, next) => {
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  next();
});

/* ── CORS (only if the site is hosted on a different origin) ──────────────── */
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
app.use('/api', (req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Accept');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

/* ── Rate limiting ────────────────────────────────────────────────────────── */
const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.RATE_LIMIT_MAX) || 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { ok: false, error: 'Too many submissions. Please wait a few minutes and try again.' },
});

/* ── Uploads: memory only, never written to disk ──────────────────────────── */
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_MB * 1024 * 1024, files: 1, fields: 20, fieldSize: 8 * 1024, parts: 25 },
});

const handleUpload = (field) => (req, res, next) => {
  const mw = field ? upload.single(field) : upload.none();
  mw(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError) {
      const msg =
        err.code === 'LIMIT_FILE_SIZE'
          ? `Attachment must be ${MAX_MB} MB or smaller.`
          : err.code === 'LIMIT_UNEXPECTED_FILE'
            ? 'Only one attachment is allowed.'
            : 'The submission could not be processed.';
      return res.status(400).json({ ok: false, error: msg, ...(err.code === 'LIMIT_FILE_SIZE' && { fieldErrors: { attachment: msg } }) });
    }
    next(err);
  });
};

function requireMail(_req, res, next) {
  if (!isMailConfigured()) {
    console.error('[inquiry] SMTP is not configured: inquiry rejected so the visitor is not shown a false success.');
    return res.status(503).json({ ok: false, error: 'Our inquiry service is temporarily unavailable. Please contact us directly by email or phone.' });
  }
  next();
}

/* ── Routes ───────────────────────────────────────────────────────────────── */
app.get('/api/health', (_req, res) => res.json({ ok: true, mail: isMailConfigured() }));

app.post('/api/quote', submitLimiter, requireMail, handleUpload('attachment'), async (req, res, next) => {
  try {
    if (spamCheck(req.body)) return res.status(400).json({ ok: false, error: 'Your submission could not be verified. Please try again.' });

    const parsed = quoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(422).json({ ok: false, error: 'Please correct the highlighted fields.', fieldErrors: flattenErrors(parsed.error) });
    }

    let attachment = null;
    if (req.file) {
      const type = detectFileType(req.file.buffer);
      if (!type) {
        const msg = 'Attachment must be a PDF, JPG, PNG or WebP file.';
        return res.status(422).json({ ok: false, error: msg, fieldErrors: { attachment: msg } });
      }
      attachment = {
        filename: `shade-reference-${Date.now()}.${type.ext}`, // never trust the client filename
        content: req.file.buffer,
        contentType: type.mime,
      };
    }

    await sendInquiryMail({ kind: 'quote', data: parsed.data, attachment, ip: req.ip });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.post('/api/contact', submitLimiter, requireMail, handleUpload(null), async (req, res, next) => {
  try {
    if (spamCheck(req.body)) return res.status(400).json({ ok: false, error: 'Your submission could not be verified. Please try again.' });
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(422).json({ ok: false, error: 'Please correct the highlighted fields.', fieldErrors: flattenErrors(parsed.error) });
    }
    await sendInquiryMail({ kind: 'contact', data: parsed.data, ip: req.ip });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.all('/api/*splat', (_req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

/* ── Static site (production) ─────────────────────────────────────────────── */
if (existsSync(DIST)) {
  app.use(
    express.static(DIST, {
      index: 'index.html',
      setHeaders(res, path) {
        if (path.includes(`${join('dist', 'assets')}`)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        else if (path.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
        else res.setHeader('Cache-Control', 'public, max-age=86400');
      },
    }),
  );
  app.get('/{*splat}', (_req, res) => res.sendFile(join(DIST, 'index.html')));
}

/* ── Errors ───────────────────────────────────────────────────────────────── */
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error('[server]', err?.message || err);
  res.status(502).json({ ok: false, error: 'We could not deliver your inquiry right now. Please try again shortly or contact us directly by email or phone.' });
});

app.listen(PORT, () => {
  console.log(`Amaan Knitwears server on http://localhost:${PORT}  (mail ${isMailConfigured() ? 'configured' : 'NOT configured'})`);
});
