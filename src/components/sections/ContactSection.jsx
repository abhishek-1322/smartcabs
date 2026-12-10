import { useState } from 'react';
import EnquiryForm from '../forms/EnquiryForm.jsx';
import { CaretDownIcon, ClockIcon, DirectionIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '../ui/Icons.jsx';
import { BUSINESS, CALL_NOW, CONTACT, WHATSAPP_FLOAT } from '../../data/site.js';
import './contact.css';

const fmt = (t) => {
  const [h, m] = t.split(':').map(Number);
  const h12 = h % 12 || 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`;
};
const range = (d) => `${fmt(d.open)} – ${fmt(d.close)}`;

function BusinessHours() {
  const [open, setOpen] = useState(false);
  const today = new Date().getDay();
  const todays = CONTACT.hours.find((d) => d.dayOfWeek === today);
  const caret = <CaretDownIcon className={`hours__caret${open ? ' is-open' : ''}`} width="16" height="16" />;

  return (
    <div className="hours">
      {!open ? (
        <table className="hours__table">
          <tbody>
            <tr className="hours__row hours__row--toggle" onClick={() => setOpen(true)}>
              <td><p className="hours__label">{CONTACT.openToday}</p></td>
              <td>
                <button type="button" className="hours__toggle" aria-expanded="false" onClick={(e) => { e.stopPropagation(); setOpen(true); }}>
                  <span className="hours__time">{range(todays)}</span>
                  {caret}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      ) : (
        <table className="hours__table hours__table--full">
          <tbody>
            {CONTACT.hours.map((d, i) => (
              <tr key={d.day} className={`hours__row${d.dayOfWeek === today ? ' is-today' : ''}`}>
                <td><p className="hours__day">{d.day}</p></td>
                <td>
                  {i === 0 ? (
                    <button type="button" className="hours__toggle" aria-expanded="true" onClick={() => setOpen(false)}>
                      <span className="hours__range">{range(d)}</span>
                      {caret}
                    </button>
                  ) : (
                    <span className="hours__range">{range(d)}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default function ContactSection() {
  return (
    <section className="sec sec--white contact" id="contact-us">
      <div className="container">
        <div className="sec-head reveal">
          <span className="sec-eyebrow">{CONTACT.title}</span>
          <h2 className="sec-title">{CONTACT.introHeading}</h2>
          <p className="sec-sub">{CONTACT.introText}</p>
        </div>

        <div className="contact__grid">
          <div className="contact__info card reveal">
            <h3 className="contact__name">{BUSINESS.name}</h3>
            <ul className="contact__rows">
              <li>
                <span className="icon-badge"><MapPinIcon size={20} /></span>
                <div><span className="contact__k">Address</span><p>{BUSINESS.addressContact}</p></div>
              </li>
              <li>
                <span className="icon-badge"><PhoneIcon size={20} /></span>
                <div><span className="contact__k">Phone</span><p><a className="link" href={BUSINESS.contactPhone.href}>{BUSINESS.contactPhone.label}, {BUSINESS.phoneSecondary.label}</a></p></div>
              </li>
              <li>
                <span className="icon-badge"><MailIcon size={20} /></span>
                <div><span className="contact__k">Email</span><p><a className="link" href={BUSINESS.email.href}>{BUSINESS.email.label}</a></p></div>
              </li>
              <li>
                <span className="icon-badge"><ClockIcon size={20} /></span>
                <div><span className="contact__k">{CONTACT.hoursTitle}</span><BusinessHours /></div>
              </li>
            </ul>
            <div className="contact__actions">
              <a href={CALL_NOW.href} className="btn btn--primary btn--pill"><PhoneIcon size={18} /> {CALL_NOW.label}</a>
              <a href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--pill">
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="contact__form card reveal" data-delay="1">
            <EnquiryForm formId="contact" layout="contact" />
          </div>
        </div>

        <div className="contact__map reveal">
          <iframe
            title="Map showing Civil City, Ludhiana, PB 141001, India"
            src={BUSINESS.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a className="contact__directions btn btn--pill btn--primary btn--sm" href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer">
            <DirectionIcon width="18" height="18" />
            <span>{CONTACT.directionsLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
