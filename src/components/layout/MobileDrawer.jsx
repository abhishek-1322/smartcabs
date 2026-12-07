import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { CloseIcon } from '../ui/Icons.jsx';
import { NAV_LINKS } from '../../data/site.js';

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

  return (
    <div
      id="mobile-navigation"
      className={`nav-drawer${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      role="dialog"
      aria-label="Site navigation"
    >
      <div className="nav-drawer__top">
        <button type="button" className="nav-drawer__close" aria-label="Close navigation" onClick={onClose} tabIndex={open ? 0 : -1}>
          <CloseIcon width="28" height="28" />
        </button>
      </div>
      <div className="nav-drawer__container">
        <ul className="nav-drawer__list">
          {NAV_LINKS.map((link) => (
            <li key={link.to} className="nav-drawer__item">
              <NavLink
                to={link.to}
                end
                tabIndex={open ? 0 : -1}
                onClick={onClose}
                className={({ isActive }) => `nav-drawer__link${isActive ? ' is-active' : ''}`}
              >
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
