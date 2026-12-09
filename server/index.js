// Smart Cabs API + production static server.
//  - POST /api/forms/:formId  validates a submission and emails it via SMTP.
//  - In production (NODE_ENV=production) it also serves dist/ with per-route SEO tags.
import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGE_META } from '../src/data/seo.js';
import { isMailConfigured } from './mailer.js';
import { handleFormSubmission } from './handleForm.js';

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
  const result = await handleFormSubmission(req.params.formId, req.body, req.ip);
  res.status(result.status).json(result.json);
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
