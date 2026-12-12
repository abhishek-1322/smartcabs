import { useEffect, useState } from 'react';
import { CloseIcon } from '../ui/Icons.jsx';
import { POPUP } from '../../data/site.js';
import { getCookie, setCookie } from '../../utils/cookies.js';
import './popup.css';

// Promotional popup shown on page load (live PopupWidgetScript). Closing it, or clicking
// its call-to-action, sets a 1-day cookie so it stays hidden.
export default function SitePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getCookie(POPUP.cookieName)) return undefined;
    const t = setTimeout(() => setOpen(true), POPUP.delaySeconds * 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && dismiss();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function dismiss() {
    setCookie(POPUP.cookieName, 'true', 1);
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title" onClick={(e) => e.target === e.currentTarget && dismiss()}>
      <div className="popup__body">
        <div className="popup__card">
          <div className="popup__close-wrap">
            <button type="button" className="popup__close" aria-label="Close popup" onClick={dismiss}>
              <CloseIcon width="22" height="22" />
            </button>
          </div>
          <div className="popup__scroll">
            <div className="popup__logo">
              <img className="popup__img" src={POPUP.image.src} srcSet={POPUP.image.srcSet} sizes={POPUP.image.sizes} alt={POPUP.image.alt} width={POPUP.image.width} height={POPUP.image.height} />
            </div>
            <div className="popup__content">
              <h3 id="popup-title" className="popup__title">{POPUP.title}</h3>
              <div className="popup__text"><p>{POPUP.description}</p></div>
              <a href={POPUP.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn--primary popup__btn" onClick={dismiss}>
                {POPUP.cta.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
