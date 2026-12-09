// Per-route SEO metadata. Used by the client (usePageMeta), by the production
// Express server and by scripts/prerender.js (which writes one HTML file per
// route for static hosts such as Vercel), so crawlers and link previews get the
// correct tags without running JavaScript.

export const SITE_URL = 'https://smartcabs.in';

// ogDescription: optional override for og:/twitter:description (defaults to description).
export const PAGE_META = {
  '/': {
    title: 'Smart Cabs Ludhiana – 24x7 Taxi & Airport Cab Service',
    description:
      '24x7 taxi service in Ludhiana: one way and round trip cabs, tour packages and airport transfers to Delhi, Chandigarh, Amritsar and Halwara. Call +91 94644 19801.',
    canonical: `${SITE_URL}/`,
    ogDescription: null,
  },
  '/faq': {
    title: 'Taxi Booking FAQ – Smart Cabs Ludhiana',
    description:
      'Answers to common questions about Smart Cabs taxi service in Ludhiana: booking, fares, airport transfers, cars available, cancellations and refunds.',
    canonical: `${SITE_URL}/faq`,
    ogDescription: null,
  },
  '/about': {
    title: 'About Smart Cabs – Trusted Taxi Service in Ludhiana',
    description:
      'Smart Cabs is a 24X7 taxi service in Civil City, Ludhiana: one way, round trip, tour packages and airport transfers from all over Punjab to Delhi, Chandigarh, Amritsar and Halwara airports.',
    canonical: `${SITE_URL}/about`,
    ogDescription: null,
  },
  '/contact': {
    title: 'Contact Smart Cabs – Book a Taxi in Ludhiana 24x7',
    description:
      'Contact Smart Cabs, Civil City, Ludhiana – call +91 94644 19801 or +91 70592 23000, WhatsApp us, or send a message. Available 24X7 for taxi bookings, airport transfers and tours.',
    canonical: `${SITE_URL}/contact`,
    ogDescription: null,
  },
  notFound: {
    title: 'Page not found | Smart Cabs',
    noindex: true,
    description: null,
    canonical: null,
    ogDescription: null,
  },
};
