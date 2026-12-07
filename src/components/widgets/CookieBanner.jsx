import { useEffect, useState } from 'react';
import { COOKIE_BANNER } from '../../data/site.js';
import { getCookie, setCookie } from '../../utils/cookies.js';
import './cookie-banner.css';

// Cookie notice (live CookieBannerScript). Both choices are remembered for 60 days.
// The site sets no analytics cookies, so "Decline" simply records the choice.
export default function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (getCookie(COOKIE_BANNER.dismissCookie)) return undefined;
    setMounted(true);
    const t = setTimeout(() => setShown(true), 200);
    return () => clearTimeout(t);
  }, []);

  const choose = (accepted) => {
    setCookie(COOKIE_BANNER.dismissCookie, 'true', 60);
    if (accepted) setCookie(COOKIE_BANNER.acceptCookie, 'true', 60);
    setShown(false);
    setTimeout(() => setMounted(false), 1000);
  };

  if (!mounted) return null;
  return (
    <div className={`cookie-banner${shown ? ' is-shown' : ''}`} role="region" aria-label="Cookie notice">
      <h4 className="cookie-banner__title">{COOKIE_BANNER.title}</h4>
      <p className="cookie-banner__text">{COOKIE_BANNER.message}</p>
      <div className="cookie-banner__actions">
        <button type="button" className="btn btn--dark cookie-banner__btn" onClick={() => choose(false)}>Decline</button>
        <button type="button" className="btn btn--dark cookie-banner__btn" onClick={() => choose(true)}>Accept</button>
      </div>
    </div>
  );
}
