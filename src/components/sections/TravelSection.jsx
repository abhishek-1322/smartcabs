import { ArrowRightIcon, MapPinIcon, PlaneIcon } from '../ui/Icons.jsx';
import { TRAVEL } from '../../data/site.js';
import './travel.css';

// "Our Services": the four consolidated airport transfers and popular tourist places.
// Every card is a link that opens WhatsApp with a pre-filled enquiry for that trip.
function AirportCard({ item }) {
  return (
    <li>
      <a className="airport-card" href={item.href} target="_blank" rel="noopener noreferrer"
        aria-label={`Enquire on WhatsApp: All Punjab to ${item.name} and vice versa`}>
        <span className="airport-card__media">
          <img src={item.image.src} srcSet={item.image.srcSet} sizes="(min-width: 1025px) 280px, (min-width: 768px) 45vw, 50vw"
            alt={item.name} loading="lazy" width="800" height="600" />
        </span>
        <span className="airport-card__foot">
          <span className="airport-card__body">
            <span className="airport-card__pre">All Punjab to</span>
            <span className="airport-card__name">{item.name}</span>
            <span className="airport-card__post">&amp; Vice Versa</span>
          </span>
          <span className="airport-card__arrow" aria-hidden="true"><ArrowRightIcon size={18} /></span>
        </span>
      </a>
    </li>
  );
}

function PlaceCard({ item }) {
  return (
    <li>
      <a className="place-card" href={item.href} target="_blank" rel="noopener noreferrer"
        aria-label={`Book a cab to ${item.name} on WhatsApp`}>
        <img src={item.image.src} srcSet={item.image.srcSet} sizes="(min-width: 1025px) 230px, (min-width: 768px) 100vw, 50vw"
          alt={item.name} loading="lazy" width="800" height="600" />
        <span className="place-card__name"><MapPinIcon size={15} />{item.name}</span>
      </a>
    </li>
  );
}

function PanelHead({ icon, title, subtitle, id }) {
  return (
    <div className="travel-panel__head">
      <span className="travel-panel__icon" aria-hidden="true">{icon}</span>
      <div>
        <h3 className="travel-panel__title" id={id}>{title}</h3>
        <p className="travel-panel__sub">{subtitle}</p>
      </div>
    </div>
  );
}

export default function TravelSection() {
  const { airports, places } = TRAVEL;
  const credits = [...airports.items, ...places.items];
  return (
    <section className="sec travel" id="services">
      <svg className="travel__deco travel__deco--plane" viewBox="0 0 320 200" aria-hidden="true">
        <path d="M10 190 C 60 90, 150 60, 250 52" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" />
        <g transform="translate(246 18) rotate(18) scale(2.6)">
          <path fill="currentColor" d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </g>
      </svg>
      <svg className="travel__deco travel__deco--hills" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 140 L70 70 L110 100 L190 20 L250 80 L290 50 L400 140 Z" />
      </svg>
      <svg className="travel__deco travel__deco--wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 70 C 320 130, 640 20, 960 60 S 1320 90, 1440 10 L1440 120 L0 120 Z" />
      </svg>

      <div className="container travel__inner">
        <div className="sec-head reveal">
          <span className="sec-eyebrow">{TRAVEL.eyebrow}</span>
          <h2 className="sec-title">{TRAVEL.title}</h2>
          <p className="sec-sub">{TRAVEL.subtitle}</p>
        </div>

        <div className="travel__panels">
          <div className="travel-panel reveal" id="airport-transfers" aria-labelledby="airport-transfers-title">
            <PanelHead icon={<PlaneIcon size={30} />} title={airports.title} subtitle={airports.subtitle} id="airport-transfers-title" />
            <ul className="airport-grid">
              {airports.items.map((a) => <AirportCard key={a.slug} item={a} />)}
            </ul>
          </div>

          <div className="travel-panel reveal" data-delay="1" id="tourist-places" aria-labelledby="tourist-places-title">
            <PanelHead icon={<MapPinIcon size={30} />} title={places.title} subtitle={places.subtitle} id="tourist-places-title" />
            <ul className="place-grid">
              {places.items.map((p) => <PlaceCard key={p.slug} item={p} />)}
            </ul>
          </div>
        </div>

        <div className="travel__cta reveal">
          <a href={TRAVEL.cta.href} className="btn btn--primary btn--pill travel__cta-btn">
            {TRAVEL.cta.label} <ArrowRightIcon size={20} />
          </a>
        </div>

        <details className="travel__credits">
          <summary>Photo credits</summary>
          <ul>
            {credits.map((c) => (
              <li key={c.slug}>
                {c.name}: <a href={c.credit.source} target="_blank" rel="noopener noreferrer">photo</a> by {c.credit.author},{' '}
                <a href={c.credit.licenseUrl} target="_blank" rel="noopener noreferrer license">{c.credit.license}</a>, via Wikimedia Commons (cropped)
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
