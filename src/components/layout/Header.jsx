import { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
// import PromoBanner from './PromoBanner.jsx';
import NavLinks from './NavLinks.jsx';
import MobileDrawer from './MobileDrawer.jsx';
import { HamburgerIcon, PhoneIcon } from '../ui/Icons.jsx';
import { BUSINESS, CALL_NOW, LOGO } from '../../data/site.js';
import './header.css';

export function Logo({ compact = false }) {
  return (
    <Link to="/" className={`site-logo${compact ? ' site-logo--compact' : ''}`} title={BUSINESS.name} aria-label={`${BUSINESS.name}, Main Page`}>
      <img src={LOGO.src} srcSet={LOGO.srcSet} alt={LOGO.alt} width="96" height="91" className="site-logo__img" />
      <span className="site-logo__text">
        <span className="site-logo__name">{BUSINESS.name}</span>
        <span className="site-logo__tag">All Over India Service</span>
        <span className="site-logo__motto">{BUSINESS.motto}</span>
      </span>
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
        <strong>{CALL_NOW.secondaryNumber}</strong>
      </span>
    </a>
  );
}

/** Promo banner (scrolls away) + sticky navigation bar. */
export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* <PromoBanner /> */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container site-header__bar">
          <button
            type="button"
            className="site-header__hamburger"
            aria-label="Open site navigation"
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation"
            onClick={() => setDrawerOpen(true)}
          >
            <HamburgerIcon width="24" height="24" />
          </button>

          <Logo />

          <div className="site-header__nav"><NavLinks /></div>

          <div className="site-header__actions">
            <CallButton />
          </div>
        </div>
      </header>
      <MobileDrawer open={drawerOpen} onClose={close} />
    </>
  );
}
