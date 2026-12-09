import { useRef, useState } from 'react';
import EnquiryForm from '../forms/EnquiryForm.jsx';
import {
  ClockIcon, NavigationIcon, PhoneIcon, PlaneIcon, RefundIcon, RepeatIcon, ShieldIcon, WhatsAppIcon,
} from '../ui/Icons.jsx';
import { BOOKING, CALL_NOW, WHATSAPP_FLOAT } from '../../data/site.js';
import './booking.css';

const ICONS = { plane: PlaneIcon, clock: ClockIcon, refund: RefundIcon, shield: ShieldIcon, navigation: NavigationIcon, repeat: RepeatIcon };

// One Way + Round-Trip booking in one card with tabs (replaces the two plain form sections).
export default function BookingSection() {
  const [active, setActive] = useState(BOOKING.tabs[0].id);
  const tabRefs = useRef([]);
  const index = BOOKING.tabs.findIndex((t) => t.id === active);

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + BOOKING.tabs.length) % BOOKING.tabs.length;
    setActive(BOOKING.tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="sec sec--cream booking" id="booking">
      <div className="booking__bg" aria-hidden="true" />
      <div className="container booking__layout">
        <aside className="booking__info reveal">
          <span className="sec-eyebrow booking__eyebrow">{BOOKING.eyebrow}</span>
          <h2 className="booking__title">{BOOKING.title}</h2>
          <p className="booking__text">{BOOKING.text}</p>
          <ul className="booking__highlights">
            {BOOKING.highlights.map((h) => {
              const Icon = ICONS[h.icon];
              return (
                <li key={h.text}>
                  <span className="booking__hl-icon"><Icon size={20} /></span>
                  <span>{h.text}</span>
                </li>
              );
            })}
          </ul>
          <div className="booking__actions">
            <a href={CALL_NOW.href} className="btn btn--primary btn--pill">
              <PhoneIcon size={18} /> {CALL_NOW.label}
            </a>
            <a href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--pill">
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
          </div>
          <p className="booking__phone">or call <a href={CALL_NOW.href}>{CALL_NOW.number}, +91 70592 23000 </a></p>
        </aside>

        <div className="booking__card card reveal" data-delay="1">
          <div className="booking__tabs" role="tablist" aria-label="Trip type" onKeyDown={onKeyDown}>
            <span className="booking__tab-indicator" style={{ transform: `translateX(${index * 100}%)` }} aria-hidden="true" />
            {BOOKING.tabs.map((t, i) => {
              const Icon = ICONS[t.icon];
              const selected = t.id === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`booking__tab${selected ? ' is-active' : ''}`}
                  onClick={() => setActive(t.id)}
                >
                  <Icon size={18} />
                  <span className="booking__tab-long">{t.label}</span>
                  <span className="booking__tab-short">{t.short}</span>
                </button>
              );
            })}
          </div>
          {BOOKING.tabs.map((t) => (
            <div
              key={t.id}
              id={`panel-${t.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${t.id}`}
              hidden={t.id !== active}
              className="booking__panel"
            >
              <EnquiryForm formId={t.id} layout="booking" submitLabel={t.id === 'one-way' ? 'Get Fare' : 'Get Fair'} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
