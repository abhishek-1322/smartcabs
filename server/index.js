// Smart Cabs API + production static server.
//  - POST /api/forms/:formId  validates a submission and emails it via SMTP.
//  - In production (NODE_ENV=production) it also serves dist/ with per-route SEO tags.
import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FORMS, validateForm } from '../src/data/forms.js';
import { PAGE_META } from '../src/data/seo.js';
import { sendSubmission, isMailConfigured } from './mailer.js';
import { verifyRecaptcha } from './recaptcha.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(isProd ? process.env.PORT || 3000 : process.env.API_PORT || 3001);

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mailConfigured: isMailConfigured() });
});

app.post('/api/forms/:formId', async (req, res) => {
  const form = FORMS[req.params.formId];
  if (!form) return res.status(404).json({ ok: false, error: 'unknown_form' });

  const body = req.body || {};
  // Honeypot field (same idea as the live site's hidden `_app_id` input).
  if (body._app_id) return res.status(400).json({ ok: false, error: 'rejected' });

  const values = {};
  form.fields.forEach((f) => {
    values[f.name] = typeof body[f.name] === 'string' ? body[f.name].slice(0, 5000) : '';
  });
  const errors = validateForm(req.params.formId, values);
  if (Object.keys(errors).length) return res.status(422).json({ ok: false, error: 'validation', errors });

  const captcha = await verifyRecaptcha(body.recaptchaToken, req.ip);
  if (!captcha.ok) return res.status(400).json({ ok: false, error: 'recaptcha' });

  if (!isMailConfigured()) {
    console.warn(`[forms] ${req.params.formId} submission received but SMTP is not configured (.env)`);
    return res.status(503).json({ ok: false, error: 'not_configured' });
  }

  try {
    await sendSubmission(form, values);
    return res.json({ ok: true });
  } catch (err) {
    console.error('[forms] send failed:', err.message);
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
});

app.use('/api', (_req, res) => res.status(404).json({ ok: false, error: 'not_found' }));

// Malformed / oversized JSON bodies → JSON error instead of Express's HTML page.
// eslint-disable-next-line no-unused-vars
app.use('/api', (err, _req, res, _next) => {
  res.status(err.status || 400).json({ ok: false, error: err.type === 'entity.too.large' ? 'too_large' : 'bad_request' });
});

if (isProd) {
  const dist = path.resolve(__dirname, '../dist');
  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/\n/g, '&#10;');

  const render = (meta) => {
    const tags = [`<title>${esc(meta.title)}</title>`];
    if (meta.description) tags.push(`<meta name="description" content="${esc(meta.description)}" />`);
    if (meta.canonical) {
      tags.push(`<link rel="canonical" href="${meta.canonical}" />`);
      tags.push(`<meta property="og:url" content="${meta.canonical}" />`);
    }
    if (meta.ogDescription) tags.push(`<meta property="og:description" content="${esc(meta.ogDescription)}" />`);
    return template.replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, tags.join('\n    '));
  };

  app.use(express.static(dist, { index: false, maxAge: '7d' }));
  app.get('*', (req, res) => {
    const route = req.path.replace(/\/+$/, '') || '/';
    const meta = PAGE_META[route];
    res.status(meta ? 200 : 404).type('html').send(render(meta || PAGE_META.notFound));
  });
}

app.listen(PORT, () => {
  console.log(`[smartcabs] ${isProd ? 'site + API' : 'API'} listening on http://localhost:${PORT}`);
  if (!isMailConfigured()) console.log('[smartcabs] SMTP not configured – form submissions will return 503 (see .env.example)');
});
