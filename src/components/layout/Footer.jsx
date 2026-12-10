import { Link } from 'react-router-dom';
import {
  ArrowRightIcon, ClockIcon, FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon, YouTubeIcon,
} from '../ui/Icons.jsx';
import { BUSINESS, CALL_NOW, FOOTER, LOGO, SOCIAL_LINKS, WHATSAPP_FLOAT } from '../../data/site.js';
import './footer.css';

const SOCIAL_ICONS = { Instagram: InstagramIcon, Facebook: FacebookIcon, YouTube: YouTubeIcon };

export default function Footer() {
  const socials = SOCIAL_LINKS.filter((s) => s.href);
  return (
    <footer className="site-footer">
      <div className="container">
        {/* Call-to-action strip */}
        <div className="footer-cta reveal">
          <div className="footer-cta__text">
            <h2>{FOOTER.ctaTitle}</h2>
            <p>{FOOTER.ctaText}</p>
          </div>
          <div className="footer-cta__actions">
            <a href={CALL_NOW.href} className="btn btn--pill footer-cta__call"><PhoneIcon size={18} /> {CALL_NOW.label}</a>
            <a href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer" className="btn btn--pill btn--whatsapp">
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-brand__logo" aria-label={`${BUSINESS.name}, Main Page`}>
              <img src={LOGO.src} srcSet={LOGO.srcSet} alt={LOGO.alt} width="72" height="68" />
              <span className="footer-brand__text">
                <span className="footer-brand__name">{BUSINESS.name}</span>
                <span className="footer-brand__motto">{BUSINESS.motto}</span>
              </span>
            </Link>
            <p className="footer-brand__tagline">{FOOTER.tagline}</p>
            <p className="footer-brand__about">{FOOTER.about}</p>
            {socials.length > 0 && (
              <ul className="footer-social" aria-label="Social media">
                {socials.map((s) => {
                  const Icon = SOCIAL_ICONS[s.name];
                  return (
                    <li key={s.name}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className={`footer-social__link footer-social__link--${s.name.toLowerCase()}`}>
                        <Icon size={20} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <nav className="footer-col" aria-label="Quick links">
            <h3 className="footer-col__title">Quick Links</h3>
            <ul className="footer-links">
              {FOOTER.quickLinks.map((l) => (
                <li key={l.to}><Link to={l.to}><ArrowRightIcon size={14} />{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-col__title">Our Services</h3>
            <ul className="footer-links footer-links--plain">
              {FOOTER.services.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Get in Touch</h3>
            <ul className="footer-contact">
              <li><MapPinIcon size={18} /><span>{BUSINESS.addressFooter}</span></li>
              <li>
                <PhoneIcon size={18} />
                <span>
                  <a href={BUSINESS.phonePrimarySpaced.href}>{BUSINESS.phonePrimarySpaced.label} ,</a>
                  <a href={BUSINESS.phoneSecondary.href}>{BUSINESS.phoneSecondary.label}</a>
                </span>
              </li>
              <li><MailIcon size={18} /><span><a href={BUSINESS.email.href}>{BUSINESS.email.label}</a></span></li>
              <li><ClockIcon size={18} /><span>{FOOTER.ctaTitle}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{BUSINESS.copyright}</p>
          <ul className="footer-bottom__links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/#refund-policy">Refund Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
