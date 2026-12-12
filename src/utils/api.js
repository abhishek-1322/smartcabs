// Posts a form to the local API. Resolves { ok: true } only when the server
// confirms the message was delivered; anything else is reported as a failure.
export async function submitForm(formId, values) {
  try {
    const res = await fetch(`/api/forms/${formId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data.ok ? { ok: true } : { ok: false, ...data };
  } catch {
    return { ok: false, error: 'network' };
  }
}
