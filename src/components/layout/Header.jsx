import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import PromoBanner from './PromoBanner.jsx';
import NavLinks from './NavLinks.jsx';
import MobileDrawer from './MobileDrawer.jsx';
import { HamburgerIcon, PhoneIcon } from '../ui/Icons.jsx';
import { BUSINESS, CALL_NOW, LOGO } from '../../data/site.js';
import './header.css';

function Logo() {
  return (
    <Link to="/" className="site-logo" title={BUSINESS.name} aria-label={`${BUSINESS.name}, Main Page`}>
      <img src={LOGO.src} srcSet={LOGO.srcSet} alt={LOGO.alt} width="96" height="91" className="site-logo__img" />
    </Link>
  );
}

function CallButton() {
  return (
    <a href={CALL_NOW.href} className="header-call" aria-label={`${CALL_NOW.label} ${CALL_NOW.number}`}>
      <span className="header-call__icon"><PhoneIcon size={18} /></span>
      <span className="header-call__text">
        <small>{CALL_NOW.label}</small>
        <strong>{CALL_NOW.number}</strong>
      </span>
    </a>
  );
}

function Phone() {
  return (
    <p className="site-phone">
      <a href={BUSINESS.phonePrimary.href}>{BUSINESS.phonePrimary.label}</a>
    </p>
  );
}

/** Site header. `children` (the home hero) renders inside the same white header section. */
export default function Header({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const close = useCallback(() => setDrawerOpen(false), []);

  return (
    <header className="site-header">
      <PromoBanner />

      {/* Desktop (≥1024px) */}
      <div className="site-header__desktop container container--header">
        <div className="site-header__top">
          <div className="site-header__side" />
          <div className="site-header__logo"><Logo /></div>
          <div className="site-header__side site-header__side--end"><CallButton /></div>
        </div>
        <div className="site-header__navrow"><NavLinks /></div>
      </div>

      {/* Mobile & tablet (<1024px) */}
      <div className="site-header__mobile container">
        <div className="site-header__mphone"><Phone /></div>
        <div className="site-header__mrow">
          <div className="site-header__mside">
            <button
              type="button"
              className="site-header__hamburger"
              aria-label="Hamburger Site Navigation Icon"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation"
              onClick={() => setDrawerOpen(true)}
            >
              <HamburgerIcon width="40" height="40" />
            </button>
          </div>
          <div className="site-header__logo"><Logo /></div>
          <div className="site-header__mside site-header__mside--end">
            <a href={CALL_NOW.href} className="header-call-icon" aria-label={`${CALL_NOW.label} ${CALL_NOW.number}`}>
              <PhoneIcon size={20} />
            </a>
          </div>
        </div>
      </div>
      <MobileDrawer open={drawerOpen} onClose={close} />

      {children}
    </header>
  );
}
