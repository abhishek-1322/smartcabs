import { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import { CaretLeftIcon } from '../components/ui/Icons.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { FAQ } from '../data/site.js';
import './faq.css';

// The live FAQ widget routes with the URL hash: #/<category> and #/<category>/<question>.
function useHashPath() {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [path, setPath] = useState(read);
  useEffect(() => {
    const onHash = () => { setPath(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return path;
}

function BackLink({ href, label }) {
  return (
    <a className="faq__back link" href={href}>
      <CaretLeftIcon width="1em" height="1em" />
      <span>{label}</span>
    </a>
  );
}

function Overview() {
  return (
    <div className="container">
      <div className="faq__intro">
        <h2 className="t-section-label faq__title">{FAQ.title}</h2>
        <div className="faq__desc"><p>{FAQ.description}</p></div>
      </div>
      <div className="faq__grid">
        {FAQ.categories.map((c) => (
          <div className="faq__cat" key={c.slug}>
            <h3 className="faq__cat-title"><a href={`#/${c.slug}`}>{c.title}</a></h3>
            <ul className="faq__q-list">
              {c.questions.map((q) => (
                <li key={q.slug}><a className="link faq__q-link" href={`#/${c.slug}/${q.slug}`}>{q.title}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Category({ category }) {
  return (
    <div className="container faq__detail">
      <BackLink href="/faq" label={FAQ.allCategoriesLabel} />
      <h2 className="faq__detail-heading">{category.title}</h2>
      <ul className="faq__list">
        {category.questions.map((q) => (
          <li key={q.slug}><a className="faq__list-link" href={`#/${category.slug}/${q.slug}`}>{q.title}</a></li>
        ))}
      </ul>
    </div>
  );
}

function Answer({ category, question }) {
  return (
    <div className="container faq__detail">
      <BackLink href={`#/${category.slug}`} label={category.title} />
      <h1 className="faq__detail-heading faq__detail-heading--answer">{question.title}</h1>
      <div className="faq__answer"><p>{question.answer}</p></div>
    </div>
  );
}

export default function Faq() {
  usePageMeta('/faq');
  const [catSlug, qSlug] = useHashPath();
  const category = FAQ.categories.find((c) => c.slug === catSlug);
  const question = category?.questions.find((q) => q.slug === qSlug);

  let view = <Overview />;
  if (category && question) view = <Answer category={category} question={question} />;
  else if (category) view = <Category category={category} />;

  return (
    <Layout footerVariant="primary">
      <section className="section section--white faq">{view}</section>
    </Layout>
  );
}
