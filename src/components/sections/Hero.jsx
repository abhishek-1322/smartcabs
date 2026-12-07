import { Link } from 'react-router-dom';
import { HERO } from '../../data/site.js';
import useFadeIn from '../../hooks/useFadeIn.js';
import './hero.css';

export default function Hero() {
  const visible = useFadeIn();
  return (
    <div className="hero">
      <div className="hero__media">
        <video className="hero__video" src={HERO.video} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div className="hero__overlay" />
        <div className="hero__content">
          <div className={`hero__text${visible ? ' is-visible' : ''}`}>
            <h2 className="hero__sup">{HERO.supTagline}</h2>
            <div className="hero__tagline-wrap">
              <h1 className="hero__tagline">{HERO.tagline}</h1>
            </div>
            <div className="hero__sub">
              <p>{HERO.subLines[0]}</p>
              <p><strong>{HERO.subLines[1]}</strong></p>
            </div>
            <div className="hero__cta">
              <Link to={HERO.cta.to} className="btn btn--primary hero__btn">{HERO.cta.label}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
