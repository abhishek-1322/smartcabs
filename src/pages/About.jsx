import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import {
  ArrowRightIcon, CheckCircleIcon, ClockIcon, InfoIcon, MapPinIcon, NavigationIcon, PhoneIcon,
  PlaneIcon, RefundIcon, RepeatIcon, ShieldIcon, UsersIcon, WhatsAppIcon,
} from '../components/ui/Icons.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { ABOUT, BUSINESS, CALL_NOW, WHATSAPP_FLOAT } from '../data/site.js';
import './about.css';

const ICONS = {
  navigation: NavigationIcon, repeat: RepeatIcon, plane: PlaneIcon, pin: MapPinIcon, clock: ClockIcon,
  refund: RefundIcon, shield: ShieldIcon, users: UsersIcon, check: CheckCircleIcon, info: InfoIcon,
};
const Icon = ({ name, size = 24 }) => { const C = ICONS[name]; return <C size={size} />; };

export default function About() {
  usePageMeta('/about');
  const { image, stats, story, services, why, cta } = ABOUT;
  return (
    <Layout>
      {/* Intro */}
      <section className="about-hero">
        <div className="container about-hero__grid">
          <div className="about-hero__text reveal">
            <span className="sec-eyebrow about-hero__eyebrow">{ABOUT.eyebrow}</span>
            <h1 className="about-hero__title">{ABOUT.title}</h1>
            <p className="about-hero__intro">{ABOUT.intro}</p>
            <div className="about-hero__actions">
              <Link to={cta.book.to} className="btn btn--primary btn--pill">{cta.book.label} <ArrowRightIcon size={18} /></Link>
              <a href={CALL_NOW.href} className="btn btn--ghost-dark btn--pill"><PhoneIcon size={18} /> {CALL_NOW.label}</a>
            </div>
            <p className="about-hero__address"><MapPinIcon size={16} /> {BUSINESS.addressContact}</p>
          </div>
          <div className="about-hero__media reveal" data-delay="1">
            <img src={image.src} srcSet={image.srcSet} sizes="(min-width: 1024px) 540px, 100vw" alt={image.alt} width="1280" height="854" />
            <div className="about-hero__badge">
              <span className="about-hero__badge-icon"><ClockIcon size={22} /></span>
              <span><strong>24X7 Hrs Available</strong><small>We are just a Call/Text away</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="about-stats-wrap">
        <div className="container">
          <ul className="about-stats reveal">
            {stats.map((s) => (
              <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section className="sec sec--white about-story">
        <div className="container about-story__grid">
          <div className="about-story__media reveal">
            <img src={story.image.src} srcSet={story.image.srcSet} sizes="(min-width: 1024px) 520px, 100vw" alt={story.image.alt} loading="lazy" width="1280" height="879" />
          </div>
          <div className="about-story__text reveal" data-delay="1">
            <span className="sec-eyebrow">Who we are</span>
            <h2 className="sec-title">{story.title}</h2>
            {story.paragraphs.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="sec sec--cream about-services">
        <div className="container">
          <div className="sec-head reveal">
            <span className="sec-eyebrow">What we offer</span>
            <h2 className="sec-title">Our Services</h2>
          </div>
          <ul className="about-services__grid">
            {services.map((s, i) => (
              <li key={s.title} className="reveal" data-delay={String((i % 3) + 1)}>
                <Link to={s.to} className="about-service card">
                  <span className="icon-badge"><Icon name={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="about-service__more">Learn more <ArrowRightIcon size={16} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why choose us */}
      <section className="sec sec--white about-why">
        <div className="container">
          <div className="sec-head reveal">
            <span className="sec-eyebrow">Why choose us</span>
            <h2 className="sec-title">Why travellers choose Smart Cabs</h2>
          </div>
          <ul className="about-why__grid">
            {why.map((w, i) => (
              <li key={w.title} className="about-why__item reveal" data-delay={String((i % 3) + 1)}>
                <span className="about-why__icon"><Icon name={w.icon} size={22} /></span>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call to action */}
      <section className="about-cta-wrap">
        <div className="container">
          <div className="about-cta reveal">
            <div>
              <h2>{cta.title}</h2>
              <p>{cta.text}</p>
            </div>
            <div className="about-cta__actions">
              <Link to={cta.book.to} className="btn btn--pill about-cta__book">{cta.book.label} <ArrowRightIcon size={18} /></Link>
              <a href={CALL_NOW.href} className="btn btn--pill about-cta__call"><PhoneIcon size={18} /> {CALL_NOW.label}</a>
              <a href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer" className="btn btn--pill btn--whatsapp"><WhatsAppIcon size={18} /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
