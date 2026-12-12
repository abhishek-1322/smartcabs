import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import EnquiryForm from '../components/forms/EnquiryForm.jsx';
import {
  ArrowRightIcon, ClockIcon, DirectionIcon, InfoIcon, MailIcon, MapPinIcon, NavigationIcon, PhoneIcon, PlaneIcon, WhatsAppIcon,
} from '../components/ui/Icons.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { BUSINESS, CALL_NOW, CONTACT, CONTACT_PAGE, FOOTER, WHATSAPP_FLOAT } from '../data/site.js';
import './contact-page.css';

const QUICK_ICONS = { navigation: NavigationIcon, plane: PlaneIcon, pin: MapPinIcon, info: InfoIcon };

export default function Contact() {
  usePageMeta('/contact');
  const P = CONTACT_PAGE;
  return (
    <Layout>
      {/* Intro */}
      <section className="cp-hero">
        <div className="container cp-hero__inner reveal">
          <span className="cp-hero__eyebrow">{P.eyebrow}</span>
          <h1 className="cp-hero__title">{P.title}</h1>
          <p className="cp-hero__intro">{P.intro}</p>
          <div className="cp-hero__actions">
            <a href={CALL_NOW.href} className="btn btn--primary btn--pill"><PhoneIcon size={18} /> {CALL_NOW.label}</a>
            <a href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--pill"><WhatsAppIcon size={18} /> WhatsApp</a>
          </div>
        </div>
      </section>

      {/* Contact methods */}
      <section className="cp-cards-wrap">
        <div className="container">
          <ul className="cp-cards">
            <li className="cp-card reveal">
              <span className="cp-card__icon"><PhoneIcon size={24} /></span>
              <h2>Call us</h2>
              <p className="cp-card__lines">
                <a href={BUSINESS.phonePrimarySpaced.href}>{BUSINESS.phonePrimarySpaced.label}</a>
                <a href={BUSINESS.phoneSecondary.href}>{BUSINESS.phoneSecondary.label}</a>
              </p>
              <p className="cp-card__note">{P.emergency}</p>
            </li>
            <li className="cp-card reveal" data-delay="1">
              <span className="cp-card__icon cp-card__icon--wa"><WhatsAppIcon size={24} /></span>
              <h2>WhatsApp</h2>
              <p className="cp-card__lines"><span>{BUSINESS.phonePrimarySpaced.label}</span></p>
              <a className="cp-card__link" href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer">Start a chat <ArrowRightIcon size={16} /></a>
            </li>
            <li className="cp-card reveal" data-delay="2">
              <span className="cp-card__icon"><MailIcon size={24} /></span>
              <h2>Email us</h2>
              <p className="cp-card__lines"><a href={BUSINESS.email.href}>{BUSINESS.email.label}</a></p>
              <a className="cp-card__link" href={BUSINESS.email.href}>Write an email <ArrowRightIcon size={16} /></a>
            </li>
            <li className="cp-card reveal" data-delay="2">
              <span className="cp-card__icon"><MapPinIcon size={24} /></span>
              <h2>Visit us</h2>
              <p className="cp-card__lines"><span>{BUSINESS.addressContact}</span></p>
              {/* <a
                className="cp-card__link"
                href="https://www.google.com/maps/dir/?api=1&destination=Smart+Cabs+Taxi+Service,+Street+No+4,+Hargovind+Pura,+Civil+Lines,+Ludhiana,+Punjab+141001"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions1
              </a> */}
              <a className="cp-card__link" href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer">{CONTACT.directionsLabel} <ArrowRightIcon size={16} /></a>
            </li>
            <li className="cp-card reveal" data-delay="3">
              <span className="cp-card__icon"><ClockIcon size={24} /></span>
              <h2>Hours</h2>
              <p className="cp-card__lines"><strong>{FOOTER.ctaTitle}</strong><span>{FOOTER.ctaText}</span></p>
              <p className="cp-card__note">We respond within 2 mins.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Form + quick links */}
      <section className="sec sec--white cp-main">
        <div className="container cp-main__grid">
          <div className="cp-form card reveal">
            <h2 className="cp-form__title">{P.formTitle}</h2>
            <p className="cp-form__text">{P.formText}</p>
            <EnquiryForm formId="contact" layout="contact" showTitle={false} />
          </div>

          <aside className="cp-side reveal" data-delay="1">
            <div className="cp-quick">
              <h2 className="cp-quick__title">{P.quickTitle}</h2>
              <ul>
                {P.quick.map((q) => {
                  const I = QUICK_ICONS[q.icon];
                  return (
                    <li key={q.to}>
                      <Link to={q.to} className="cp-quick__link">
                        <span className="cp-quick__icon"><I size={20} /></span>
                        <span>{q.label}</span>
                        <ArrowRightIcon size={16} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="cp-call">
              <p className="cp-call__label">{FOOTER.ctaTitle}</p>
              <a href={CALL_NOW.href} className="cp-call__number">{CALL_NOW.number}</a>
              <p className="cp-call__text">{P.emergency}</p>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="cp-map-wrap">
        <div className="container">
          <div className="cp-map reveal">
            <iframe
              title="Map showing Civil City, Ludhiana, PB 141001, India"
              src={BUSINESS.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="cp-map__card">
              <span className="cp-card__icon"><MapPinIcon size={22} /></span>
              <div>
                <strong>{BUSINESS.name}</strong>
                <span>{BUSINESS.addressContact}</span>
              </div>
              <a className="btn btn--primary btn--pill btn--sm" href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer">
                <DirectionIcon width="16" height="16" /> {CONTACT.directionsLabel}
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
