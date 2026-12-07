// All copy, links and asset paths below are taken verbatim from https://smartcabs.in/
// (including its quirks, e.g. the "Get Fair" title and reused WhatsApp messages),
// because this project is a faithful rebuild, not a rewrite.

const WA = 'https://api.whatsapp.com/send?phone=91%209464419801&text=';
export const whatsapp = (text) => WA + text;

export const BUSINESS = {
  name: 'Smart Cabs',
  phonePrimary: { label: '+91 9464419801', href: 'tel:+919464419801' },
  phonePrimarySpaced: { label: '+91 94644 19801', href: 'tel:+919464419801' },
  phoneSecondary: { label: '+917059223000', href: 'tel:+917059223000' },
  addressContact: 'Civil City, Ludhiana, PB 141001, India',
  addressFooter: 'Civil City, Ludhiana, Punjab, India',
  directionsUrl: 'https://www.google.com/maps?daddr=Civil+City,+Ludhiana,+PB+141001,+India',
  mapEmbedUrl: 'https://www.google.com/maps?q=Civil+City,+Ludhiana,+PB+141001,+India&z=14&output=embed',
  contactPhone: { label: '+91 94644 19801', href: 'tel:+919464419801' },
  copyright: 'Copyright © 2026 Smart Cabs - All Rights Reserved.',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'FAQ', to: '/faq' },
];

export const IMG = '/assets/images';

export const LOGO = {
  src: `${IMG}/brand/logo-96x91.png`,
  srcSet: `${IMG}/brand/logo-96x91.png, ${IMG}/brand/logo-192x182.png 2x, ${IMG}/brand/logo-288x273.png 3x`,
  alt: 'Smart Cabs',
};

export const PROMO_TEXT = 'Get 20% off till 31st Oct, on your 1st RIDE!';

export const HERO = {
  video: '/assets/video/hero-2288604438.mp4',
  supTagline: 'Welcome',
  tagline: 'Your Personal Chauffeur,  Just a Tap Away',
  subLines: ['All Over INDIA Service ', '+91 7059223000'],
  cta: { label: 'Book Reliable Taxi Service', to: '/' },
};

export const ONE_WAY = {
  heading: 'One Way Service',
  introHeading: 'Chandigarh, Amritsar & Delhi Airport (24x7)',
  introText: '!',
};

export const ROUND_TRIP = {
  heading: 'Round-Trip & Up-Down',
  introHeading: 'We respond within 2 mins',
  introText: 'If there is any Emergency, we suggest you to make a call',
};

// largeW = real width of the "-large" file (the CDN caps it at the original's size)
const slide = (n, id, largeW) => ({
  src: `${IMG}/spotlight/slide-${n}-${id}-1280.jpg`,
  srcSet: `${IMG}/spotlight/slide-${n}-${id}-806.jpg 806w, ${IMG}/spotlight/slide-${n}-${id}-1280.jpg 1280w, ${IMG}/spotlight/slide-${n}-${id}-large.jpg ${largeW}w`,
});

export const SPOTLIGHT = {
  label: 'Tour Packages',
  tagline: 'One Tour & Billion Memories. \nExperience All-India',
  slides: [slide(1, '1695485106', 2120), slide(2, '1941471617', 2090), slide(3, '1470569305', 2121), slide(4, '1044377038', 2121), slide(5, '2253846066', 2560)],
  slideInterval: 7000,
  subTagline: 'We keep your details private and end to end encrypted',
  cta: { label: 'Book Your Ride Now', href: whatsapp('I%20want%20to%20KNOW%20ABOUT%20TRIP%20FAIRS') },
  marquee: "- Don't just travel, Discover the soul of Incredible India",
};

const fleetImg = (slug) => ({
  src: `${IMG}/fleet/${slug}-360.jpg`,
  srcSet: `${IMG}/fleet/${slug}-360.jpg 1x, ${IMG}/fleet/${slug}-720.jpg 2x`,
});
const book = (v) => whatsapp(`I%20want%20to%20Book%20${v}%20FROM%20___%20TO%20___`);

export const FLEET = {
  sectionTitle: 'Menu / Price List',
  categoryTitle: 'Our Fleets',
  categoryDescription: '...',
  footnote: 'Add a footnote if this applies to your business',
  items: [
    { title: 'Innova Hycross', price: 'Luxury', link: { label: 'Book', href: book('INNOVA%20HYCROSS') }, image: fleetImg('innova-hycross') },
    { title: 'Innova Crysta', price: 'Luxury', link: { label: 'Book', href: book('INNOVA%20CRYSTA') }, image: fleetImg('innova-crysta') },
    { title: 'Kia Carens', price: 'Premium', link: { label: 'Book', href: book('KIA%20KAREN') }, image: fleetImg('kia-carens') },
    { title: 'Ertiga', price: 'Economic', link: { label: 'Book', href: book('ERTIGA') }, image: fleetImg('ertiga') },
    { title: 'Swift Dezire', price: 'Economic', link: { label: 'Book', href: book('DZIRE') }, image: fleetImg('swift-dzire') },
    { title: 'Aura', price: 'Economic', link: { label: 'Book', href: book('AURA') }, image: fleetImg('aura') },
    { title: 'Tempo traveller', price: '12,17,26 Seats', link: { label: 'Book Group Touring', href: book('TEMPO%20TRAVELLER') }, image: fleetImg('tempo-traveller') },
    { title: 'Urbania', price: 'Luxury', link: { label: 'Book Business Class Group Touring', href: book('URBANIA') }, image: fleetImg('urbania') },
  ],
};

const fare = (route) => whatsapp(`I%20want%20to%20KNOW%20ABOUT%20TRIP%20FAIRS%20FROM%20${route}%20TO%20DELHI`);
const CHD = fare('CHANDIGARH');
const routeItems = [
  ['Ludhiana to Delhi', '01', fare('DELHI')],
  ['Amritsar to Delhi', '02', fare('AMRITSAR')],
  ['Chandigarh to Delhi', '03', CHD],
  ['Raikot to Delhi IGI', '04'], ['Phagwara to Delhi IGI', '05'], ['Noormahal to Delhi IGI', '06'],
  ['Nakodar to Delhi IGI', '07'], ['Nawanshahar to Delhi IGI', '08'], ['Jagraon to Delhi IGI', '09'],
  ['Jalandhar to Delhi IGI', '10'], ['Hoshiarpur to Delhi IGI', '11'], ['Banga to Delhi IGI', '12'],
  ['Abohar to Delhi IGI', '22'], ['Phillaur to Delhi IGI', '14'], ['Goraya to Delhi IGI', '15'],
  ['Kapurthala to Delhi IGI', '16'], ['Moga to Delhi IGI', '17'], ['Jagraon to Delhi IGI', '18'],
  ['Khanna to Delhi IGI', '19'], ['Mohali to Delhi IGI', '20'], ['Patiala to Delhi IGI', '21'],
  ['Adampur to Delhi IGI', '22'], ['Ahmedgarh to Delhi IGI', '23'], ['Amloh to Delhi IGI', '24'],
  ['Anandpur to Delhi IGI', '25'], ['Badhni Kalan to Delhi IGI', '26'], ['Bagha Purana to Delhi IGI', '27'],
  ['Balachaur to Delhi IGI', '28'], ['Banur to Delhi IGI', '29'], ['Barnala to Delhi IGI', '30'],
  ['Bassi Pathana to Delhi IGI', '31'], ['Batala to Delhi IGI', '32'],
];

export const PRICING = {
  sectionTitle: 'PRICING',
  categoryTitle: 'To Delhi Airport',
  categoryDescription: 'Add a description about this category',
  footnote: 'More',
  items: routeItems.map(([title, price, href = CHD]) => ({ title, price, link: { label: 'Enquire', href } })),
};

export const COUNTDOWN = {
  background: {
    src: `${IMG}/backgrounds/countdown-1644775768-1920.jpg`,
    sizes: [
      [1023, `${IMG}/backgrounds/countdown-1644775768-1023.jpg`],
      [1535, `${IMG}/backgrounds/countdown-1644775768-1535.jpg`],
      [1920, `${IMG}/backgrounds/countdown-1644775768-1920.jpg`],
      [99999, `${IMG}/backgrounds/countdown-1644775768-large.jpg`],
    ],
  },
  startDate: 1793343600000,
  endDate: 1796112000000,
  running: {
    headline: 'We Announces Lucky winner at the end of every month!',
    description: 'ਜੇਤੂ ਯਾਤਰੀ ਦਾ ਪੂਰਾ ਕਿਰਾਇਆ ਵਾਪਸ ਹੋਵੇਗਾ',
  },
  complete: { headline: 'Here is the WINNER', description: 'will be announced soon' },
  labels: {
    days: { label: 'Days', mobileLabel: 'Days' },
    hours: { label: 'Hours', mobileLabel: 'Hrs' },
    minutes: { label: 'Minutes', mobileLabel: 'Mins' },
    seconds: { label: 'Seconds', mobileLabel: 'Secs' },
  },
};

export const REFUND = { title: 'Return and Refund Policy' };

export const CONTACT = {
  title: 'Contact Us',
  introHeading: 'Better yet, see us in person!',
  introText: 'We love our customers, so feel free to contact us anytime',
  hoursTitle: 'Hours',
  openToday: 'Open today',
  // dayOfWeek follows Date#getDay (0 = Sunday)
  hours: [
    { day: 'Mon', dayOfWeek: 1, open: '09:00', close: '09:00' },
    { day: 'Tue', dayOfWeek: 2, open: '09:00', close: '09:00' },
    { day: 'Wed', dayOfWeek: 3, open: '09:00', close: '09:00' },
    { day: 'Thu', dayOfWeek: 4, open: '09:00', close: '09:00' },
    { day: 'Fri', dayOfWeek: 5, open: '09:00', close: '09:00' },
    { day: 'Sat', dayOfWeek: 6, open: '09:00', close: '09:00' },
    { day: 'Sun', dayOfWeek: 0, open: '09:00', close: '09:00' },
  ],
  revealLabel: 'Drop us a line!',
  cancelLabel: 'Cancel',
  directionsLabel: 'Get directions',
};

export const POPUP = {
  image: {
    src: `${IMG}/popup/popup-logo-515x234.jpeg`,
    srcSet: `${IMG}/popup/popup-logo-515x234.jpeg 1x, ${IMG}/popup/popup-logo-1024x465.jpeg 2x`,
    mobileSrcSet: `${IMG}/popup/popup-logo-403x183.jpeg 1x, ${IMG}/popup/popup-logo-1024x465.jpeg 2x`,
  },
  title: '24X7 Hrs Available',
  description: 'We are just a Call/Text away',
  cta: { label: 'Give us a shout', href: whatsapp('I%20want%20to%20KNOW%20ABOUT%20TRIP%20FAIRS%20FROM%20___%20TO%20___') },
  cookieName: 'wam_widgets_popup_closed_16a156f5-20fb-47e2-85b7-d45f39e08881_1793686253296',
  delaySeconds: 0,
};

export const COOKIE_BANNER = {
  title: 'This website uses cookies.',
  message:
    'We use cookies to analyze website traffic and optimize your website experience. By accepting our use of cookies, your data will be aggregated with all other user data.',
  dismissCookie: 'cookie_warning_dismissed',
  acceptCookie: 'cookie_terms_accepted',
};

export const CHAT = {
  title: 'Contact Us',
  subtitle: "We'll respond as soon as we can.",
};

export const FAQ = {
  title: 'Frequently Asked Questions',
  description: 'Please reach out to us if you cannot find an answer to your question.',
  allCategoriesLabel: 'All Categories',
  // Every answer below restates information already published on the site (services, highlights,
  // fleet, routes, refund policy, lucky draw). "Per Km Scheme" is the original question from the live site.
  categories: [
    {
      slug: 'booking',
      title: 'Booking',
      questions: [
        { slug: 'how-to-book', title: 'How do I book a taxi?', answer: 'Fill in the One Way or Round-Trip form on our home page, call us on +91 94644 19801, or send us a WhatsApp message. We will confirm your trip and fare.' },
        { slug: 'available-24x7', title: 'Are you available 24x7?', answer: 'Yes. We are available 24X7 – we are just a Call/Text away.' },
        { slug: 'response-time', title: 'How quickly will you respond?', answer: 'We respond within 2 mins. If there is any emergency, we suggest you make a call.' },
        { slug: 'trip-types', title: 'What kind of trips do you offer?', answer: 'One Way, Round-Trip & Up-Down, Tour Packages and Delhi Airport transfers.' },
        { slug: 'all-india', title: 'Do you travel outside Punjab?', answer: 'Yes. We provide All Over INDIA Service, including tour packages across the country.' },
        { slug: 'privacy', title: 'Are my details safe with you?', answer: 'Yes. We keep your details private and end to end encrypted.' },
      ],
    },
    {
      slug: 'per-km-scheme',
      title: 'Per Km Scheme',
      questions: [
        { slug: 'per-km-available', title: 'Per km available', answer: 'yes we do provide taxi on per kilometer charges' },
        { slug: 'trip-fare', title: 'How do I find out the fare for my trip?', answer: 'Use the Get Fare form on our home page, or enquire on WhatsApp with your pickup and drop locations, and we will share the fare for your trip.' },
      ],
    },
    {
      slug: 'airport-transfers',
      title: 'Airport Transfers',
      questions: [
        { slug: 'which-airports', title: 'Which airports do you serve?', answer: 'Chandigarh, Amritsar and Delhi Airport, 24x7.' },
        { slug: 'delhi-igi-cities', title: 'Which cities do you cover for Delhi IGI Airport?', answer: 'We run Delhi Airport trips from Ludhiana, Amritsar, Chandigarh, Jalandhar, Hoshiarpur, Phagwara, Moga, Khanna, Mohali, Patiala, Barnala, Batala and many more cities. See the "To Delhi Airport" section on our home page to search for your city.' },
      ],
    },
    {
      slug: 'fleet',
      title: 'Our Fleet',
      questions: [
        { slug: 'which-cars', title: 'Which cars are available?', answer: 'Luxury: Innova Hycross, Innova Crysta and Urbania. Premium: Kia Carens. Economic: Ertiga, Swift Dezire and Aura.' },
        { slug: 'group-travel', title: 'Do you have vehicles for group travel?', answer: 'Yes. Our Tempo Traveller comes in 12, 17 and 26 seat options for group touring, and the Urbania is available for business class group touring.' },
      ],
    },
    {
      slug: 'cancellation-refunds',
      title: 'Cancellation & Refunds',
      questions: [
        { slug: 'when-refund', title: 'When do I get a 100% refund?', answer: 'You get a 100% refund if you cancel your ride at least 24 HRS before the scheduled pickup time, or if a driver fails to arrive or cancels the ride on their end.' },
        { slug: 'refund-time', title: 'How long does a refund take?', answer: 'Refunds are processed immediately but may take 3 to 5 business days to appear on your bank statement.' },
        { slug: 'journey-issue', title: 'What if I have a problem during my journey?', answer: 'If you experience any vehicle issues or safety concerns during your journey, please contact our support team within 1 hour for a partial or full fare review.' },
      ],
    },
    {
      slug: 'offers',
      title: 'Offers & Lucky Draw',
      questions: [
        { slug: 'lucky-draw', title: 'What is the monthly lucky draw?', answer: 'We announce a lucky winner at the end of every month. The winning passenger gets their full fare refunded.' },
      ],
    },
  ],
};

export const NOT_FOUND = {
  title: 'Page Not Found',
  description: 'We can’t seem to find the page you’re looking for.',
  cta: 'Go To Home Page',
};

export const RECAPTCHA_NOTICE = {
  privacy: { label: 'Privacy Policy', href: 'https://policies.google.com/privacy' },
  terms: { label: 'Terms of Service', href: 'https://policies.google.com/terms' },
};

/* ---------- Redesign additions ---------- */

// "Call Now" buttons dial the main business number (also the WhatsApp number).
export const CALL_NOW = { label: 'Call Now', number: '+91 94644 19801', href: 'tel:+919464419801' };

// Floating WhatsApp button – opens a chat with the business number.
export const WHATSAPP_FLOAT = {
  label: 'Chat on WhatsApp',
  href: whatsapp('Hi%20Smart%20Cabs%2C%20I%20want%20to%20book%20a%20taxi'),
};

// Social profiles shown in the footer. Paste the full profile URLs here –
// an icon is only rendered when its URL is filled in (no dead links).
export const SOCIAL_LINKS = [
  { name: 'Instagram', href: '' },
  { name: 'Facebook', href: '' },
  { name: 'YouTube', href: '' },
];

// Facts taken from the existing site copy (no new claims).
export const BOOKING = {
  eyebrow: 'Book Your Ride',
  title: 'Get your fare in minutes',
  text: 'If there is any Emergency, we suggest you to make a call',
  highlights: [
    { icon: 'plane', text: 'Chandigarh, Amritsar & Delhi Airport (24x7)' },
    { icon: 'clock', text: 'We respond within 2 mins' },
    { icon: 'refund', text: '100% refund if you cancel at least 24 HRS before pickup' },
    { icon: 'shield', text: 'We keep your details private and end to end encrypted' },
  ],
  tabs: [
    { id: 'one-way', label: 'One Way Service', short: 'One Way', icon: 'navigation' },
    { id: 'round-trip', label: 'Round-Trip & Up-Down', short: 'Round Trip', icon: 'repeat' },
  ],
};

export const FOOTER = {
  tagline: 'Your Personal Chauffeur, Just a Tap Away',
  about: 'All Over INDIA Service. One Way, Round-Trip & Up-Down, Tour Packages and Delhi Airport transfers from Ludhiana.',
  ctaTitle: '24X7 Hrs Available',
  ctaText: 'We are just a Call/Text away',
  quickLinks: [
    { label: 'Home', to: '/' },
    { label: 'Book a Ride', to: '/#booking' },
    { label: 'Our Fleets', to: '/#fleet' },
    { label: 'Delhi Airport Pricing', to: '/#pricing' },
    { label: 'Contact Us', to: '/#contact-us' },
    { label: 'FAQ', to: '/faq' },
  ],
  services: ['One Way Service', 'Round-Trip & Up-Down', 'Tour Packages', 'Delhi Airport Transfers'],
};
