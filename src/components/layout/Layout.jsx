import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SitePopup from '../widgets/SitePopup.jsx';
import CookieBanner from '../widgets/CookieBanner.jsx';
import ChatWidget from '../widgets/ChatWidget.jsx';

export default function Layout({ hero, footerVariant, children }) {
  return (
    <div className="page">
      <Header>{hero}</Header>
      <main id="main">{children}</main>
      <Footer variant={footerVariant} />
      <CookieBanner />
      <ChatWidget />
      <SitePopup />
    </div>
  );
}
