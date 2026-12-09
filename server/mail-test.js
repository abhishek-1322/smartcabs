// Checks the SMTP settings in .env (or the environment).
//   npm run mail:test            → log in to the SMTP server only
//   npm run mail:test -- --send  → also send one test email to MAIL_TO
import 'dotenv/config';
import { getTransporter, isMailConfigured } from './mailer.js';

if (!isMailConfigured()) {
  console.error('SMTP is not configured: set SMTP_HOST and MAIL_TO (and SMTP_USER / SMTP_PASS) in .env. See .env.example.');
  process.exit(1);
}

const { SMTP_HOST, SMTP_PORT = '587', SMTP_SECURE, SMTP_USER, MAIL_TO } = process.env;
console.log(`Connecting to ${SMTP_HOST}:${SMTP_PORT} (secure=${String(SMTP_SECURE) === 'true'}) as ${SMTP_USER || '(no login)'} …`);

try {
  const transporter = getTransporter();
  await transporter.verify();
  console.log('OK: the SMTP server accepted the login.');
  if (process.argv.includes('--send')) {
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || SMTP_USER,
      to: MAIL_TO,
      subject: '[smartcabs.in] SMTP test',
      text: 'This is a test email from the Smart Cabs website (npm run mail:test). If you can read it, form emails will be delivered.',
    });
    console.log(`OK: test email sent to ${MAIL_TO} (${info.response || info.messageId}). Check that inbox, including spam.`);
  }
  process.exit(0);
} catch (err) {
  console.error(`FAILED: ${err.message}`);
  if (err.responseCode === 535 || /auth/i.test(err.message)) console.error('Hint: check SMTP_USER / SMTP_PASS (the mailbox password).');
  if (/timeout|ECONNREFUSED|ENOTFOUND|ETIMEDOUT/i.test(err.message)) console.error('Hint: check SMTP_HOST, or try SMTP_PORT=587 with SMTP_SECURE=false.');
  process.exit(1);
}
