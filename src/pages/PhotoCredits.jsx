import Layout from '../components/layout/Layout.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { TRAVEL } from '../data/site.js';
import './photo-credits.css';

// Attribution required by the CC BY / CC BY-SA licences of the Wikimedia Commons photos.
export default function PhotoCredits() {
  usePageMeta('/photo-credits');
  const groups = [
    { title: 'Airport transfers', items: TRAVEL.airports.items },
    { title: 'Popular tourist places', items: TRAVEL.places.items },
    { title: 'Holy places & religious destinations', items: TRAVEL.holy.items },
  ];
  return (
    <Layout>
      <section className="sec sec--white credits">
        <div className="container credits__inner">
          <h1 className="sec-title">Photo Credits</h1>
          <p className="credits__intro">The airport, tourist place and holy place photos on this website come from Wikimedia Commons and are used under the licences below. They have been cropped and resized.</p>
          {groups.map((g) => (
            <div key={g.title} className="credits__group">
              <h2>{g.title}</h2>
              <ul>
                {g.items.map((c) => (
                  <li key={c.slug}>
                    <strong>{c.name}:</strong>{' '}
                    <a href={c.credit.source} target="_blank" rel="noopener noreferrer">photo</a> by {c.credit.author},{' '}
                    <a href={c.credit.licenseUrl} target="_blank" rel="noopener noreferrer license">{c.credit.license}</a>, via Wikimedia Commons
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
