import nodemailer from 'nodemailer';

let transporter;

export function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.MAIL_TO);
}

export function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE) === 'true',
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
  }
  return transporter;
}

const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export async function sendSubmission(form, values) {
  // Prefix grouped labels so e.g. the two "From" fields of the round-trip form stay distinguishable.
  const PREFIX = { onward: 'Onward ', return: 'Return ' };
  const rows = form.fields.map((f) => [`${PREFIX[f.group] || ''}${f.label}`, values[f.name] || '—']);
  const replyField = form.fields.find((f) => f.replyTo);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif">${rows
    .map(([k, v]) => `<tr><th align="left" style="border-bottom:1px solid #eee">${escapeHtml(k)}</th><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join('')}</table>`;

  await getTransporter().sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: process.env.MAIL_TO,
    replyTo: replyField ? values[replyField.name] : undefined,
    subject: `[smartcabs.in] ${form.subject}`,
    text,
    html,
  });
}
