import { useEffect, useState } from 'react';
import Marquee from '../ui/Marquee.jsx';
import { SPOTLIGHT } from '../../data/site.js';
import './spotlight.css';

export default function Spotlight() {
  const [active, setActive] = useState(0);
  const count = SPOTLIGHT.slides.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % count), SPOTLIGHT.slideInterval);
    return () => clearInterval(id);
  }, [count]);

  return (
    <section className="spotlight section--cream" id="tour-packages">
      <div className="spotlight__inner">
        <p className="spotlight__label">{SPOTLIGHT.label}</p>
        <div className="spotlight__tagline-wrap">
          <h1 className="spotlight__tagline">{SPOTLIGHT.tagline}</h1>
        </div>
        <div className="spotlight__media">
          {SPOTLIGHT.slides.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              srcSet={s.srcSet}
              sizes="(min-width: 768px) 96vw, 100vw"
              alt=""
              className="spotlight__img"
              style={{ opacity: i === active ? 1 : 0 }}
              loading={i === 0 ? 'eager' : 'lazy'}
              aria-hidden={i !== active}
            />
          ))}
        </div>
        <div className="spotlight__sub-wrap">
          <div className="spotlight__sub"><p>{SPOTLIGHT.subTagline}</p></div>
        </div>
        <div className="spotlight__cta">
          <a href={SPOTLIGHT.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn--primary spotlight__btn">
            {SPOTLIGHT.cta.label}
          </a>
        </div>
      </div>
      <Marquee text={SPOTLIGHT.marquee} />
    </section>
  );
}
