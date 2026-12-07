import { useState } from 'react';
import EnquiryForm from '../forms/EnquiryForm.jsx';
import { CaretDownIcon, DirectionIcon } from '../ui/Icons.jsx';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import { BUSINESS, CONTACT } from '../../data/site.js';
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
  const [formOpen, setFormOpen] = useState(false);
  const desktop = useMediaQuery('(min-width: 1024px)');

  return (
    <div className="contact" id="contact-us">
      <section className={`contact__info${formOpen && desktop ? ' is-covered' : ''}`}>
        <div className="contact__info-inner">
          <h2 className="t-section-label contact__title">{CONTACT.title}</h2>
          <div className="contact__block">
            <h4 className="t-heading-md contact__h4">{CONTACT.introHeading}</h4>
            <div className="t-body contact__p"><p>{CONTACT.introText}</p></div>
          </div>
          <div className="contact__block">
            <h4 className="t-heading-md contact__h4">{BUSINESS.name}</h4>
            <p className="t-body contact__p">{BUSINESS.addressContact}</p>
            <p className="t-body"><a className="link" href={BUSINESS.contactPhone.href}>{BUSINESS.contactPhone.label}</a></p>
          </div>
          <div className="contact__block">
            <h4 className="t-heading-md contact__h4">{CONTACT.hoursTitle}</h4>
            <BusinessHours />
            {!desktop && formOpen ? (
              <div className="contact__mobile-form">
                <EnquiryForm formId="contact" layout="contact" onCancel={() => setFormOpen(false)} />
              </div>
            ) : (
              <div className="contact__reveal">
                <button type="button" className="btn btn--primary contact__reveal-btn" onClick={() => setFormOpen(true)}>
                  {CONTACT.revealLabel}
                </button>
              </div>
            )}
          </div>
        </div>

        {desktop && (
          <div className={`contact__overlay${formOpen ? ' is-open' : ''}`} aria-hidden={!formOpen}>
            <div className="contact__overlay-inner">
              {formOpen && <EnquiryForm formId="contact" layout="contact" onCancel={() => setFormOpen(false)} />}
            </div>
          </div>
        )}
      </section>

      <div className="contact__map">
        <iframe
          title="Map showing Civil City, Ludhiana, PB 141001, India"
          src={BUSINESS.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a className="contact__directions" href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer">
          <DirectionIcon width="18" height="18" className="contact__directions-icon" />
          <span>{CONTACT.directionsLabel}</span>
        </a>
      </div>
    </div>
  );
}
