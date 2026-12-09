// Form submission logic shared by the Express server (server/index.js) and the
// Vercel serverless function (api/forms/[formId].js). Returns { status, json }.
import { FORMS, validateForm } from '../src/data/forms.js';
import { sendSubmission, isMailConfigured } from './mailer.js';
import { verifyRecaptcha } from './recaptcha.js';

export async function handleFormSubmission(formId, body, ip) {
  const form = Object.prototype.hasOwnProperty.call(FORMS, formId) ? FORMS[formId] : undefined;
  if (!form) return { status: 404, json: { ok: false, error: 'unknown_form' } };

  body = body && typeof body === 'object' ? body : {};
  // Honeypot field (same idea as the live site's hidden `_app_id` input).
  if (body._app_id) return { status: 400, json: { ok: false, error: 'rejected' } };

  const values = {};
  form.fields.forEach((f) => {
    values[f.name] = typeof body[f.name] === 'string' ? body[f.name].slice(0, 5000) : '';
  });
  const errors = validateForm(formId, values);
  if (Object.keys(errors).length) return { status: 422, json: { ok: false, error: 'validation', errors } };

  const captcha = await verifyRecaptcha(body.recaptchaToken, ip);
  if (!captcha.ok) return { status: 400, json: { ok: false, error: 'recaptcha' } };

  if (!isMailConfigured()) {
    console.warn(`[forms] ${formId} submission received but SMTP is not configured`);
    return { status: 503, json: { ok: false, error: 'not_configured' } };
  }

  try {
    await sendSubmission(form, values);
    return { status: 200, json: { ok: true } };
  } catch (err) {
    console.error('[forms] send failed:', err.message);
    return { status: 502, json: { ok: false, error: 'send_failed' } };
  }
}
