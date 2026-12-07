import { useCallback, useEffect, useState } from 'react';
import Marquee from '../ui/Marquee.jsx';
import { ChevronLeftIcon, ChevronRightIcon, WhatsAppIcon } from '../ui/Icons.jsx';
import { SPOTLIGHT } from '../../data/site.js';
import './spotlight.css';

export default function Spotlight() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = SPOTLIGHT.slides.length;
  const go = useCallback((i) => setActive((i + count) % count), [count]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % count), SPOTLIGHT.slideInterval);
    return () => clearInterval(id);
  }, [count, paused, active]);

  return (
    <section className="spotlight sec sec--cream" id="tour-packages">
      <div className="container spotlight__inner">
        <div className="sec-head reveal">
          <p className="spotlight__label">{SPOTLIGHT.label}</p>
          <h2 className="sec-title spotlight__tagline">{SPOTLIGHT.tagline}</h2>
        </div>

        <div
          className="spotlight__media reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Tour package photos"
        >
          {SPOTLIGHT.slides.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              srcSet={s.srcSet}
              sizes="(min-width: 1280px) 1232px, 100vw"
              alt=""
              className={`spotlight__img${i === active ? ' is-active' : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              aria-hidden={i !== active}
            />
          ))}
          <div className="spotlight__shade" aria-hidden="true" />
          <div className="spotlight__overlay">
            <p className="spotlight__sub">{SPOTLIGHT.subTagline}</p>
            <a href={SPOTLIGHT.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--pill">
              <WhatsAppIcon size={18} /> {SPOTLIGHT.cta.label}
            </a>
          </div>
          <button type="button" className="spotlight__arrow spotlight__arrow--prev" aria-label="Previous photo" onClick={() => go(active - 1)}>
            <ChevronLeftIcon size={22} />
          </button>
          <button type="button" className="spotlight__arrow spotlight__arrow--next" aria-label="Next photo" onClick={() => go(active + 1)}>
            <ChevronRightIcon size={22} />
          </button>
          <div className="spotlight__dots">
            {SPOTLIGHT.slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                className={`spotlight__dot${i === active ? ' is-active' : ''}`}
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === active}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>
      </div>
      <Marquee text={SPOTLIGHT.marquee} />
    </section>
  );
}
