import { Link } from 'react-router-dom';
import { BUSINESS } from '../../data/site.js';
import './footer.css';

/** variant: 'cream' (home) | 'primary' (FAQ / 404) – matches the live site. */
export default function Footer({ variant = 'cream' }) {
  return (
    <footer className={`site-footer site-footer--${variant} section`}>
      <div className="container">
        <div className="site-footer__inner">
          <div className="site-footer__links">
            <ul>
              <li><Link to="/" className="site-footer__page-link">Home</Link></li>
            </ul>
          </div>
          <p className="site-footer__text site-footer__text--bold">{BUSINESS.name}</p>
          <p className="site-footer__text">{BUSINESS.addressFooter}</p>
          <p className="site-footer__text site-footer__text--phones">
            <a href={BUSINESS.phonePrimarySpaced.href}>{BUSINESS.phonePrimarySpaced.label}</a>{' '}
            <a href={BUSINESS.phoneSecondary.href}>{BUSINESS.phoneSecondary.label}</a>
          </p>
        </div>
        <div className="site-footer__bottom">
          <div className="site-footer__copyright"><p>{BUSINESS.copyright}</p></div>
          <div className="site-footer__aside" />
        </div>
      </div>
    </footer>
  );
}
