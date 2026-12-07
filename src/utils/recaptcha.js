// Optional reCAPTCHA v3 (the live site uses it). Active only when VITE_RECAPTCHA_SITE_KEY is set.
const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
let loader;

function load() {
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
      s.async = true;
      s.onload = () => window.grecaptcha.ready(resolve);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return loader;
}

export async function getRecaptchaToken(action) {
  if (!SITE_KEY) return undefined;
  await load();
  return window.grecaptcha.execute(SITE_KEY, { action });
}
