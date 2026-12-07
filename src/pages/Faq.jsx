import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import { CloseIcon, PhoneIcon, SearchIcon, WhatsAppIcon } from '../components/ui/Icons.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { CALL_NOW, FAQ, WHATSAPP_FLOAT } from '../data/site.js';
import './faq.css';

// Deep links from the original site keep working: #/<category> and #/<category>/<question>.
function useHashPath() {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [path, setPath] = useState(read);
  useEffect(() => {
    const onHash = () => setPath(read());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return path;
}

const TOTAL = FAQ.categories.reduce((n, c) => n + c.questions.length, 0);

function QuestionItem({ category, question, open }) {
  const id = `faq-${category.slug}-${question.slug}`;
  return (
    <li className={`faq-item${open ? ' is-open' : ''}`} id={id}>
      <h3 className="faq-item__heading">
        <a
          className="faq-item__q"
          href={open ? `#/${category.slug}` : `#/${category.slug}/${question.slug}`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
        >
          <span>{question.title}</span>
          <span className="faq-item__plus" aria-hidden="true" />
        </a>
      </h3>
      <div className="faq-item__a" id={`${id}-a`} role="region" aria-hidden={!open}>
        <div><p className="faq__answer">{question.answer}</p></div>
      </div>
    </li>
  );
}

export default function Faq() {
  usePageMeta('/faq');
  const [catSlug, qSlug] = useHashPath();
  const [query, setQuery] = useState('');
  const active = FAQ.categories.find((c) => c.slug === catSlug);
  const q = query.trim().toLowerCase();

  const groups = useMemo(
    () => FAQ.categories
      .filter((c) => !active || c.slug === active.slug)
      .map((c) => ({
        ...c,
        questions: c.questions.filter((x) => !q || `${x.title} ${x.answer}`.toLowerCase().includes(q)),
      }))
      .filter((c) => c.questions.length),
    [active, q],
  );

  // Opening a deep link scrolls the question into view.
  useEffect(() => {
    if (!active || !qSlug) return;
    const t = setTimeout(() => document.getElementById(`faq-${active.slug}-${qSlug}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    return () => clearTimeout(t);
  }, [active, qSlug]);

  return (
    <Layout>
      <section className="faq">
        <div className="container">
          <header className="faq-hero">
            <span className="faq-hero__eyebrow">Help Centre</span>
            <h1 className="faq-hero__title">{FAQ.title}</h1>
            <p className="faq-hero__desc">{FAQ.description}</p>
            <div className="faq-search">
              <SearchIcon size={20} className="faq-search__icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions"
                aria-label="Search questions"
              />
              {query && (
                <button type="button" className="faq-search__clear" onClick={() => setQuery('')} aria-label="Clear search">
                  <CloseIcon width="16" height="16" />
                </button>
              )}
            </div>
          </header>

          <div className="faq-layout">
            <aside className="faq-side">
              <nav className="faq-cats" aria-label="FAQ categories">
                <span className="faq-side__label">Categories</span>
                <ul>
                  <li>
                    <a href="#/" className={`faq-cat${!active ? ' is-active' : ''}`} aria-current={!active ? 'true' : undefined}>
                      <span>{FAQ.allCategoriesLabel}</span><span className="faq-cat__count">{TOTAL}</span>
                    </a>
                  </li>
                  {FAQ.categories.map((c) => (
                    <li key={c.slug}>
                      <a href={`#/${c.slug}`} className={`faq-cat${active?.slug === c.slug ? ' is-active' : ''}`} aria-current={active?.slug === c.slug ? 'true' : undefined}>
                        <span>{c.title}</span><span className="faq-cat__count">{c.questions.length}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="faq-help">
                <h2 className="faq-help__title">Still have questions?</h2>
                <p className="faq-help__text">We are just a Call/Text away, 24X7.</p>
                <a href={CALL_NOW.href} className="btn btn--primary btn--pill"><PhoneIcon size={18} /> {CALL_NOW.label}</a>
                <a href={WHATSAPP_FLOAT.href} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--pill">
                  <WhatsAppIcon size={18} /> WhatsApp
                </a>
              </div>
            </aside>

            <div className="faq-main">
              {groups.map((c) => (
                <div className="faq-group" key={c.slug}>
                  <h2 className="faq-group__title">{c.title}</h2>
                  <ul className="faq-list">
                    {c.questions.map((x) => (
                      <QuestionItem key={x.slug} category={c} question={x} open={active?.slug === c.slug && qSlug === x.slug} />
                    ))}
                  </ul>
                </div>
              ))}
              {groups.length === 0 && (
                <div className="faq-empty">
                  <p>No questions match “{query}”.</p>
                  <p>Call or WhatsApp us and we will answer it for you.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
