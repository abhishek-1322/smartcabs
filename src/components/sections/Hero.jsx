import { CALL_NOW, HERO } from '../../data/site.js';
import { PhoneIcon } from '../ui/Icons.jsx';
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
              <a href="#booking" className="btn btn--primary btn--pill hero__btn">{HERO.cta.label}</a>
              <a href={CALL_NOW.href} className="btn btn--ghost-light btn--pill hero__btn"><PhoneIcon size={18} /> {CALL_NOW.label}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
