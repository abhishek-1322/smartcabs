import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../data/site.js';

// Desktop navigation (HOME | FAQ). The active page gets the underline.
export default function NavLinks() {
  return (
    <nav className="site-nav" aria-label="Main">
      <ul className="site-nav__list">
        {NAV_LINKS.map((link) => (
          <li key={link.to} className="site-nav__item">
            <NavLink to={link.to} end className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
