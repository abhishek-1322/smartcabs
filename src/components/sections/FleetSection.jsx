import { useMemo, useState } from 'react';
import { UsersIcon, WhatsAppIcon } from '../ui/Icons.jsx';
import { FLEET } from '../../data/site.js';
import './fleet.css';

// Category of a vehicle for the filter chips: the live "price" label (Luxury / Premium /
// Economic), or "Group Travel" for seat-count labels such as "12,17,26 Seats".
const categoryOf = (item) => (/seats/i.test(item.price) ? 'Group Travel' : item.price);

export default function FleetSection() {
  const categories = useMemo(() => ['All', ...new Set(FLEET.items.map(categoryOf))], []);
  const [filter, setFilter] = useState('All');
  const items = FLEET.items.filter((i) => filter === 'All' || categoryOf(i) === filter);

  return (
    <section className="sec sec--white fleet" id="fleet">
      <div className="container">
        <div className="sec-head reveal">
          <span className="sec-eyebrow">{FLEET.sectionTitle}</span>
          <h2 className="sec-title">{FLEET.categoryTitle}</h2>
        </div>

        <div className="chips reveal" role="group" aria-label="Filter vehicles">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${filter === c ? ' is-active' : ''}`}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
              <span className="chip__count">{c === 'All' ? FLEET.items.length : FLEET.items.filter((i) => categoryOf(i) === c).length}</span>
            </button>
          ))}
        </div>

        <div className="fleet__grid">
          {items.map((item) => (
            <article className="fleet-card card card--hover" key={item.title}>
              <div className="fleet-card__media">
                <img src={item.image.src} srcSet={item.image.srcSet} alt={item.title} width="360" height="270" loading="lazy" />
                <span className={`fleet-card__badge fleet-card__badge--${categoryOf(item).split(' ')[0].toLowerCase()}`}>
                  {/seats/i.test(item.price) && <UsersIcon size={14} />}
                  {item.price}
                </span>
              </div>
              <div className="fleet-card__body">
                <h3 className="fleet-card__title">{item.title}</h3>
                <a className="fleet-card__cta" href={item.link.href} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} />
                  <span>{item.link.label}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
