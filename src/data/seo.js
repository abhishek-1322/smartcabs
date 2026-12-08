// Per-route metadata copied verbatim from the live site. Used by the client
// (usePageMeta) and by the production server (injected into index.html so
// crawlers receive the correct tags without running JavaScript).

export const SITE_URL = 'https://smartcabs.in';

export const PAGE_META = {
  '/': {
    title: 'Smart Cabs',
    description:
      'fastest safe reliable TAXI services in ludhiana \nShaan e cab\nhttps://Mahadevtourtravels.com\nhttps://www.abtaxiservices.com\nhttps://www.singhsaabtaxiservice.in/',
    canonical: `${SITE_URL}/`,
    ogDescription: 'All Over INDIA Service \n+91 7059223000',
  },
  '/faq': {
    title: 'Smart Cabs',
    description:
      'Explore Smart Cabs FAQ for insightful answers about our services and customer support. Get informed and ready for your next ride!',
    canonical: `${SITE_URL}/faq`,
    ogDescription: null,
  },
  '/about': {
    title: 'About Us | Smart Cabs',
    description:
      'Smart Cabs is a 24X7 taxi service in Civil City, Ludhiana: one way, round trip, tour packages and airport transfers from all over Punjab to Delhi, Chandigarh, Amritsar and Halwara airports.',
    canonical: `${SITE_URL}/about`,
    ogDescription: 'All Over INDIA Service \n+91 7059223000',
  },
  '/contact': {
    title: 'Contact Us | Smart Cabs',
    description:
      'Contact Smart Cabs, Civil City, Ludhiana – call +91 94644 19801 or +91 70592 23000, WhatsApp us, or send a message. Available 24X7 for taxi bookings, airport transfers and tours.',
    canonical: `${SITE_URL}/contact`,
    ogDescription: 'All Over INDIA Service \n+91 7059223000',
  },
  '/photo-credits': {
    title: 'Photo Credits | Smart Cabs',
    description: 'Credits and licences for the airport and tourist place photos used on the Smart Cabs website.',
    canonical: `${SITE_URL}/photo-credits`,
    ogDescription: 'All Over INDIA Service \n+91 7059223000',
  },
  notFound: {
    title: 'Smart Cabs',
    description: null,
    canonical: null,
    ogDescription: null,
  },
};
