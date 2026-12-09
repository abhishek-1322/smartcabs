// Vercel serverless function: POST /api/forms/:formId
// Same behaviour as the Express route in server/index.js. SMTP settings come from
// the Vercel project's Environment Variables (see README → "Email (GoDaddy SMTP)").
import { handleFormSubmission } from '../../server/handleForm.js';

const MAX_BYTES = 50 * 1024;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  if (Number(req.headers['content-length'] || 0) > MAX_BYTES) {
    return res.status(413).json({ ok: false, error: 'too_large' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: 'bad_request' }); }
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || undefined;
  const formId = Array.isArray(req.query.formId) ? req.query.formId[0] : req.query.formId;
  const result = await handleFormSubmission(formId, body, ip);
  return res.status(result.status).json(result.json);
}
