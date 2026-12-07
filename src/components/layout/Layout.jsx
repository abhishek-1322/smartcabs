import { useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SitePopup from '../widgets/SitePopup.jsx';
import CookieBanner from '../widgets/CookieBanner.jsx';
import ChatWidget from '../widgets/ChatWidget.jsx';
import FloatingActions from '../widgets/FloatingActions.jsx';
import useReveal from '../../hooks/useReveal.js';

export default function Layout({ hero, children }) {
  const { pathname } = useLocation();
  useReveal(pathname);
  return (
    <div className="page">
      <Header>{hero}</Header>
      <main id="main">{children}</main>
      <Footer />
      <CookieBanner />
      <FloatingActions />
      <ChatWidget />
      <SitePopup />
    </div>
  );
}
