import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRightIcon, CloseIcon, PhoneIcon, WhatsAppIcon } from '../ui/Icons.jsx';
import { BUSINESS, CALL_NOW, LOGO, NAV_LINKS, WHATSAPP_FLOAT } from '../../data/site.js';

export default function MobileDrawer({ open, onClose }) {
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open, onClose]);

  const tab = open ? 0 : -1;
  return (
    <>
      <div className={`nav-backdrop${open ? ' is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <div
        id="mobile-navigation"
        className={`nav-drawer${open ? ' is-open' : ''}`}
        aria-hidden={!open}
        role="dialog"
        aria-label="Site navigation"
      >
        <div className="nav-drawer__top">
          <span className="nav-drawer__brand">
            <img src={LOGO.src} srcSet={LOGO.srcSet} alt="" width="48" height="45" />
            <span className="nav-drawer__brand-text">
              <span>{BUSINESS.name}</span>
              <span className="nav-drawer__motto">{BUSINESS.motto}</span>
            </span>
          </span>
          <button type="button" className="nav-drawer__close" aria-label="Close navigation" onClick={onClose} tabIndex={tab}>
            <CloseIcon width="22" height="22" />
          </button>
        </div>

        <nav className="nav-drawer__container" aria-label="Mobile">
          <ul className="nav-drawer__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to} className="nav-drawer__item">
                <NavLink
                  to={link.to}
                  end
                  tabIndex={tab}
                  onClick={onClose}
                  className={({ isActive }) => `nav-drawer__link${isActive ? ' is-active' : ''}`}
                >
                  <span>{link.label}</span>
                  <ArrowRightIcon size={18} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-drawer__contact">
          <p className="nav-drawer__label">24X7 Hrs Available</p>
          <a href={CALL_NOW.href} className="btn btn--primary btn--pill" tabIndex={tab}><PhoneIcon size={18} />
            <div className='nav-darwer-contact-numbers'>
              <span>{CALL_NOW.number}</span>
              <span>{CALL_NOW.secondaryNumber}</span>
            </div>
          </a>
          <a href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--pill" tabIndex={tab}>
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
          <p className="nav-drawer__address">{BUSINESS.addressFooter}</p>
        </div>
      </div>
    </>
  );
}
