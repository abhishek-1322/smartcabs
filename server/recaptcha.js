// Optional Google reCAPTCHA v3 verification. Skipped when RECAPTCHA_SECRET is unset.
export async function verifyRecaptcha(token, remoteip) {
  const secret = process.env.RECAPTCHA_SECRET;
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false };
  try {
    const params = new URLSearchParams({ secret, response: token });
    if (remoteip) params.set('remoteip', remoteip);
    const r = await fetch('https://www.google.com/recaptcha/api/siteverify', { method: 'POST', body: params });
    const data = await r.json();
    const min = Number(process.env.RECAPTCHA_MIN_SCORE || 0.5);
    return { ok: Boolean(data.success) && (data.score === undefined || data.score >= min) };
  } catch {
    return { ok: false };
  }
}
