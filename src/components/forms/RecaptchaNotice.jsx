import { RECAPTCHA_NOTICE } from '../../data/site.js';

export default function RecaptchaNotice() {
  return (
    <div className="recaptcha-notice">
      <p>
        This site is protected by reCAPTCHA and the Google{' '}
        <a href={RECAPTCHA_NOTICE.privacy.href} target="_blank" rel="noopener noreferrer">{RECAPTCHA_NOTICE.privacy.label}</a>{' '}
        and{' '}
        <a href={RECAPTCHA_NOTICE.terms.href} target="_blank" rel="noopener noreferrer">{RECAPTCHA_NOTICE.terms.label}</a>{' '}
        apply.
      </p>
    </div>
  );
}
