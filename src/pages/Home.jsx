import Layout from '../components/layout/Layout.jsx';
import Hero from '../components/sections/Hero.jsx';
import BookingSection from '../components/sections/BookingSection.jsx';
import Spotlight from '../components/sections/Spotlight.jsx';
import FleetSection from '../components/sections/FleetSection.jsx';
import CountdownBanner from '../components/sections/CountdownBanner.jsx';
import RefundPolicy from '../components/sections/RefundPolicy.jsx';
import ContactSection from '../components/sections/ContactSection.jsx';
import RoutesSection from '../components/sections/RoutesSection.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

export default function Home() {
  usePageMeta('/');
  return (
    <Layout hero={<Hero />}>
      <BookingSection />
      <FleetSection />
      <Spotlight />
      <RoutesSection />
      <CountdownBanner />
      <RefundPolicy />
      <ContactSection />
    </Layout>
  );
}
