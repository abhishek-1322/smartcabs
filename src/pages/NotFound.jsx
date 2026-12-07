import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { NOT_FOUND } from '../data/site.js';
import './not-found.css';

export default function NotFound() {
  usePageMeta('notFound');
  return (
    <Layout footerVariant="primary">
      <section className="section section--white not-found">
        <div className="container not-found__inner">
          <h1 className="not-found__title">{NOT_FOUND.title}</h1>
          <p className="not-found__text">{NOT_FOUND.description}</p>
          <Link to="/" className="btn btn--black not-found__btn">{NOT_FOUND.cta}</Link>
        </div>
      </section>
    </Layout>
  );
}
