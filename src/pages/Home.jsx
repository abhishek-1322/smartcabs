import Layout from '../components/layout/Layout.jsx';
import Hero from '../components/sections/Hero.jsx';
import OneWaySection from '../components/sections/OneWaySection.jsx';
import RoundTripSection from '../components/sections/RoundTripSection.jsx';
import Spotlight from '../components/sections/Spotlight.jsx';
import MenuSection from '../components/sections/MenuSection.jsx';
import CountdownBanner from '../components/sections/CountdownBanner.jsx';
import RefundPolicy from '../components/sections/RefundPolicy.jsx';
import ContactSection from '../components/sections/ContactSection.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { FLEET, PRICING } from '../data/site.js';

export default function Home() {
  usePageMeta('/');
  return (
    <Layout hero={<Hero />} footerVariant="cream">
      <OneWaySection />
      <RoundTripSection />
      <Spotlight />
      <MenuSection data={FLEET} id="fleet" />
      <CountdownBanner />
      <RefundPolicy />
      <ContactSection />
      <MenuSection data={PRICING} theme="primary" id="pricing" />
    </Layout>
  );
}
