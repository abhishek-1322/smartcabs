import { useState } from 'react';
import { ArrowRightIcon, CloseIcon, PlaneIcon, SearchIcon } from '../ui/Icons.jsx';
import { PRICING } from '../../data/site.js';
import './routes.css';

const INITIAL = 9;

// "To Delhi Airport" routes: searchable list of cards, first 9 shown until expanded.
export default function RoutesSection() {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const q = query.trim().toLowerCase();
  const matches = PRICING.items.filter((r) => r.title.toLowerCase().includes(q));
  const visible = q || expanded ? matches : matches.slice(0, INITIAL);

  return (
    <section className="sec routes" id="pricing">
      <div className="container">
        <div className="sec-head reveal">
          <span className="sec-eyebrow routes__eyebrow">{PRICING.sectionTitle}</span>
          <h2 className="sec-title">{PRICING.categoryTitle}</h2>
          <p className="sec-sub routes__sub">Find your city and enquire on WhatsApp for the trip fare.</p>
        </div>

        <div className="routes__search reveal">
          <SearchIcon size={20} className="routes__search-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your city, e.g. Jalandhar"
            aria-label="Search routes by city"
          />
          {query && (
            <button type="button" className="routes__clear" aria-label="Clear search" onClick={() => setQuery('')}>
              <CloseIcon width="18" height="18" />
            </button>
          )}
        </div>

        <ul className="routes__grid" aria-live="polite">
          {visible.map((r, i) => {
            const [from] = r.title.split(' to ');
            const to = r.title.slice(from.length + 4);
            return (
              <li className="route-card" key={`${r.title}-${i}`}>
                <span className="route-card__no">{r.price}</span>
                <div className="route-card__path">
                  <span className="route-card__from">{from}</span>
                  <span className="route-card__line" aria-hidden="true"><PlaneIcon size={16} /></span>
                  <span className="route-card__to">{to}</span>
                </div>
                <a className="route-card__cta" href={r.link.href} target="_blank" rel="noopener noreferrer" aria-label={`${r.link.label}: ${r.title}`}>
                  {r.link.label} <ArrowRightIcon size={16} />
                </a>
              </li>
            );
          })}
        </ul>
        {!matches.length && <p className="routes__empty">No route found for “{query}”. Call or WhatsApp us — we cover all over India.</p>}

        {!q && matches.length > INITIAL && (
          <div className="routes__more">
            <button type="button" className="btn btn--pill btn--ghost-dark" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
              {expanded ? 'Show fewer routes' : `Show all ${matches.length} routes`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
