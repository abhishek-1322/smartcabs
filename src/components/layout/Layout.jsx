import { useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SitePopup from '../widgets/SitePopup.jsx';
// Cookie banner hidden for now (owner's request). Uncomment this import and
// <CookieBanner /> below to bring it back.
// import CookieBanner from '../widgets/CookieBanner.jsx';
import FloatingActions from '../widgets/FloatingActions.jsx';
import useReveal from '../../hooks/useReveal.js';

export default function Layout({ hero, children }) {
  const { pathname } = useLocation();
  useReveal(pathname);
  return (
    <div className="page">
      <Header />
      {hero && <div className="hero-wrap">{hero}</div>}
      <main id="main">{children}</main>
      <Footer />
      {/* <CookieBanner /> */}
      <FloatingActions />
      <SitePopup />
    </div>
  );
}
