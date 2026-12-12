// All copy, links and asset paths below are taken verbatim from https://smartcabs.in/
// (including its quirks, e.g. the "Get Fair" title and reused WhatsApp messages),
// because this project is a faithful rebuild, not a rewrite.

const WA = 'https://api.whatsapp.com/send?phone=91%209464419801&text=';
export const whatsapp = (text) => WA + text;

export const BUSINESS = {
  name: 'Smart Cabs',
  motto: 'Safe Journey, Smart Choice',
  phonePrimary: { label: '+91 94644 19801', href: 'tel:+919464419801' },
  phonePrimarySpaced: { label: '+91 94644 19801', href: 'tel:+919464419801' },
  phoneSecondary: { label: '+91 70592 23000', href: 'tel:+917059223000' },
  addressContact: 'Street No. 4, Civil City, Ludhiana, Punjab',
  addressFooter: 'Street No. 4, Civil City, Ludhiana, Punjab',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Smart+Cabs+Taxi+Service,+Street+No+4,+Hargovind+Pura,+Civil+Lines,+Ludhiana,+Punjab+141001',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3422.507447048511!2d75.82945509999999!3d30.928389100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a835354cca4dd%3A0xcc8bd13917686cb7!2sSmart%20Cabs%20Taxi%20Service!5e0!3m2!1sen!2sin!4v1796749879174!5m2!1sen!2sin',
  contactPhone: { label: '+91 94644 19801', href: 'tel:+919464419801' },
  email: { label: 'info@smartcabs.in', href: 'mailto:info@smartcabs.in' },
  copyright: 'Copyright © 2026 Smart Cabs - All Rights Reserved.',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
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
  supTagline: 'WELCOME TO SMART CABS',
  tagline: 'Your Personal Chauffeur,  Just a Tap Away',
  subLines: ['All Over India Service ', '+91 9464419801, +91 7059223000'],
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

// Our Services: four consolidated airport transfers + popular tourist places.
// Cards open WhatsApp with a pre-filled enquiry (same booking channel as the fleet cards).
// Photos: Wikimedia Commons, free licences; credits are on the /photo-credits page, linked from the footer (see docs/ASSETS.md).
const photo = (file) => ({
  src: `${IMG}/${file}-800.jpg`,
  srcSet: `${IMG}/${file}-400.jpg 400w, ${IMG}/${file}-800.jpg 800w, ${IMG}/${file}-1600.jpg 1600w`,
});

export const TRAVEL = {
  eyebrow: 'Our Services',
  title: 'Your Travel, Our Priority',
  subtitle: 'Book your cab for airport transfers or explore top tourist destinations with ease.',
  airports: {
    title: 'Airport Transfers',
    subtitle: 'From anywhere in Punjab to major airports and back',
    items: [
      { slug: 'delhi-airport', name: 'Delhi Airport', image: photo('airports/delhi-airport'), credit: { author: 'Bharatahs', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Sculpture_of_hasta_mudras_at_Indira_Gandhi_International_Airport.jpg' }, href: whatsapp('I%20want%20to%20KNOW%20ABOUT%20TRIP%20FAIRS%20FROM%20PUNJAB%20TO%20DELHI%20AIRPORT%20(OR%20VICE%20VERSA)') },
      { slug: 'chandigarh-airport', name: 'Chandigarh Airport', image: photo('airports/chandigarh-airport'), credit: { author: 'Biswarup Ganguly', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0', source: 'https://commons.wikimedia.org/wiki/File:Terminal_Building_-_Chandigarh_International_Airport_-_Mohali_2016-08-04_5870.JPG' }, href: whatsapp('I%20want%20to%20KNOW%20ABOUT%20TRIP%20FAIRS%20FROM%20PUNJAB%20TO%20CHANDIGARH%20AIRPORT%20(OR%20VICE%20VERSA)') },
      { slug: 'amritsar-airport', name: 'Amritsar Airport', image: photo('airports/amritsar-airport'), credit: { author: 'ほっきー', license: 'CC0', licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en', source: 'https://commons.wikimedia.org/wiki/File:Amritsar_Airport_2024.jpg' }, href: whatsapp('I%20want%20to%20KNOW%20ABOUT%20TRIP%20FAIRS%20FROM%20PUNJAB%20TO%20AMRITSAR%20AIRPORT%20(OR%20VICE%20VERSA)') },
      { slug: 'halwara-airport', name: 'Halwara Airport', image: photo('airports/halwara-airport'), credit: { author: 'IAMANKURMAHAJAN', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:HALWARA_AIRPORT.jpg' }, href: whatsapp('I%20want%20to%20KNOW%20ABOUT%20TRIP%20FAIRS%20FROM%20PUNJAB%20TO%20HALWARA%20AIRPORT%20(OR%20VICE%20VERSA)') },
    ],
  },
  places: {
    title: 'Popular Tourist Places',
    subtitle: 'Explore the best destinations with our reliable cab service',
    items: [
      { slug: 'kashmir', name: 'Kashmir', image: photo('destinations/kashmir'), credit: { author: 'Suhail Skindar Sofi', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Dal_Lake_Hazratbal_Srinagar.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20KASHMIR') },
      { slug: 'manali', name: 'Manali', image: photo('destinations/manali'), credit: { author: 'Shameer Thajudeen', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Mountains,_Manali,_Himachal_Pradesh.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20MANALI') },
      { slug: 'chandigarh', name: 'Chandigarh', image: photo('destinations/chandigarh'), credit: { author: 'Raakesh Blokhra', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0', source: 'https://commons.wikimedia.org/wiki/File:Open_Hand_monument,_Chandigarh.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20CHANDIGARH') },
      { slug: 'rishikesh', name: 'Rishikesh', image: photo('destinations/rishikesh'), credit: { author: 'Snehrashmi', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Lakshman_Jhula_Bridge_-_Hrishikesh_-_Uttarakhand_001.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20RISHIKESH') },
      { slug: 'mussoorie', name: 'Mussoorie', image: photo('destinations/mussoorie'), credit: { author: 'Inder S Kharayat', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:Kempty_Falls_Mussoorie_2.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20MUSSOORIE') },
      { slug: 'shimla', name: 'Shimla', image: photo('destinations/shimla'), credit: { author: 'ShashankSharma2511', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0', source: 'https://commons.wikimedia.org/wiki/File:Christ_Church,_Shimla.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20SHIMLA') },
      { slug: 'dharamshala', name: 'Dharamshala', image: photo('destinations/dharamshala'), credit: { author: 'Tanvi.sharmaaa', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0', source: 'https://commons.wikimedia.org/wiki/File:Triund_Hill_Top.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20DHARAMSHALA') },
      { slug: 'dalhousie', name: 'Dalhousie', image: photo('destinations/dalhousie'), credit: { author: 'Kashyap Ankita', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Dalhousie_Khajjiar.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20DALHOUSIE') },
      { slug: 'jaipur', name: 'Jaipur', image: photo('destinations/jaipur'), credit: { author: 'Chainwit.', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20JAIPUR') },
      { slug: 'amritsar', name: 'Amritsar', image: photo('destinations/amritsar'), credit: { author: 'Oleg Yunakov', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:Hamandir_Sahib_(Golden_Temple).jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20AMRITSAR') },
    ],
  },
  holy: {
    title: 'Holy Places & Religious Destinations',
    subtitle: 'Book a comfortable cab for your pilgrimage to India’s most visited holy places',
    items: [
      { slug: 'kedarnath', name: 'Kedarnath', alt: 'Kedarnath Temple, Uttarakhand', image: photo('holy-places/kedarnath'), credit: { author: 'Shivam Kumar 766', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_in_Rainy_season.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20KEDARNATH') },
      { slug: 'haridwar', name: 'Haridwar', alt: 'Har Ki Pauri, Haridwar, Uttarakhand', image: photo('holy-places/haridwar'), credit: { author: 'Livefree2013', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:Har_Ki_Pauri,_Haridwar.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20HARIDWAR') },
      { slug: 'vaishno-devi', name: 'Vaishno Devi', alt: 'Mata Vaishno Devi Bhawan, Katra, Jammu & Kashmir', image: photo('holy-places/vaishno-devi'), credit: { author: 'Devansh srivastav', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Vaisno_dev_bhawan.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20VAISHNO%20DEVI%20(KATRA)') },
      { slug: 'kashi-vishwanath', name: 'Kashi Vishwanath', alt: 'Kashi Vishwanath Temple, Varanasi, Uttar Pradesh', image: photo('holy-places/kashi-vishwanath'), credit: { author: 'Gannu03', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Shri_Kashi_Vishwanath_Temple_6.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20KASHI%20VISHWANATH%20(VARANASI)') },
      { slug: 'ayodhya-ram-mandir', name: 'Ayodhya Ram Mandir', alt: 'Gateway in the Shri Ram Janmabhoomi Mandir complex, Ayodhya, Uttar Pradesh', image: photo('holy-places/ayodhya-ram-mandir'), credit: { author: 'Gamerzer', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Illuminated_gateway_inside_Shri_Ram_Janmabhoomi_Mandir_complex,_Ayodhya.png' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20AYODHYA%20RAM%20MANDIR') },
      { slug: 'badrinath', name: 'Badrinath', alt: 'Badrinath Temple, Uttarakhand', image: photo('holy-places/badrinath'), credit: { author: 'Harshit SR', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Badrinath_Temple.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20BADRINATH') },
      { slug: 'golden-temple', name: 'Golden Temple', alt: 'Golden Temple (Sri Harmandir Sahib), Amritsar, Punjab', image: photo('holy-places/golden-temple'), credit: { author: 'Bernard Gagnon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Golden_Temple,_Amritsar_02.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20GOLDEN%20TEMPLE%20(AMRITSAR)') },
      { slug: 'jagannath-puri', name: 'Jagannath Puri', alt: 'Jagannath Temple, Puri, Odisha', image: photo('holy-places/jagannath-puri'), credit: { author: 'Prachites', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:Shri_Jagannath_temple.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20JAGANNATH%20PURI') },
      { slug: 'somnath', name: 'Somnath', alt: 'Somnath Temple, Gujarat', image: photo('holy-places/somnath'), credit: { author: 'B. SurajPatro1997', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Somanath_mandir_(cropped).jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20SOMNATH') },
      { slug: 'tirupati-balaji', name: 'Tirupati Balaji', alt: 'Sri Venkateswara Temple, Tirumala (Tirupati), Andhra Pradesh', image: photo('holy-places/tirupati-balaji'), credit: { author: 'Siddharth Verma 101', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Sri_Venkateswara_Swamy_Temple_in_Tirumala_in_Chittoor_district,Andhra_Pradesh.jpg' }, href: whatsapp('I%20want%20to%20BOOK%20A%20CAB%20TO%20TIRUPATI%20BALAJI') },
    ],
  },
  cta: { label: 'Book Your Ride Today', href: '#booking' },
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
    { day: 'Mon', dayOfWeek: 1, open: '09:00', close: '21:00' },
    { day: 'Tue', dayOfWeek: 2, open: '09:00', close: '21:00' },
    { day: 'Wed', dayOfWeek: 3, open: '09:00', close: '21:00' },
    { day: 'Thu', dayOfWeek: 4, open: '09:00', close: '21:00' },
    { day: 'Fri', dayOfWeek: 5, open: '09:00', close: '21:00' },
    { day: 'Sat', dayOfWeek: 6, open: '09:00', close: '21:00' },
    { day: 'Sun', dayOfWeek: 0, open: '09:00', close: '21:00' },
  ],
  revealLabel: 'Drop us a line!',
  cancelLabel: 'Cancel',
  directionsLabel: 'Get directions',
};

export const POPUP = {
  // The green & yellow "SMART CABS – Taxi Service" logo (supplied by the owner,
  // 2026-12-10, background made transparent; original in docs/brand/) is used
  // only here, in the welcome popup. Everywhere else uses LOGO above.
  image: {
    src: `${IMG}/brand/logo-2026-600.webp`,
    srcSet: [200, 400, 600, 1200].map((w) => `${IMG}/brand/logo-2026-${w}.webp ${w}w`).join(', '),
    sizes: '(max-width: 560px) calc(100vw - 88px), 450px',
    width: 2134,
    height: 694,
    alt: 'Smart Cabs – Taxi Service',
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
        { slug: 'all-india', title: 'Do you travel outside Punjab?', answer: 'Yes. We provide All Over India Service, including tour packages across the country.' },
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
        { slug: 'which-airports', title: 'Which airports do you serve?', answer: 'Delhi, Chandigarh, Amritsar and Halwara airports – from anywhere in Punjab to the airport and back.' },
        { slug: 'delhi-igi-cities', title: 'Do you pick up from my city in Punjab?', answer: 'Yes. Our airport transfers run from anywhere in Punjab to Delhi, Chandigarh, Amritsar and Halwara airports, and back. Call or WhatsApp us with your pickup city to get the fare.' },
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
export const CALL_NOW = { label: 'Call Now', number: '+91 94644 19801', href: 'tel:+919464419801', secondaryNumber:'+91 70592 23000' };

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
  about: 'All Over India Service. One Way, Round-Trip & Up-Down, Tour Packages and Delhi Airport transfers from Ludhiana.',
  ctaTitle: '24X7 Hrs Available',
  ctaText: 'We are just a Call/Text away',
  quickLinks: [
    { label: 'Home', to: '/' },
    { label: 'Book a Ride', to: '/#booking' },
    { label: 'Our Fleets', to: '/#fleet' },
    { label: 'Airport Transfers', to: '/#services' },
    { label: 'Tourist Places', to: '/#tourist-places' },
    { label: 'Holy Places', to: '/#holy-places' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'FAQ', to: '/faq' },
  ],
  services: ['One Way Service', 'Round-Trip & Up-Down', 'Tour Packages', 'Delhi Airport Transfers'],
};

/* ---------- About Us page ----------
   Every statement restates information already published on this site
   (tagline, services, highlights, fleet, airports, refund policy, lucky draw, address).
   Add your own story (founding year, team, milestones) in `story` if you want one. */
const spot = (n, id) => ({
  src: `${IMG}/spotlight/slide-${n}-${id}-1280.jpg`,
  srcSet: `${IMG}/spotlight/slide-${n}-${id}-806.jpg 806w, ${IMG}/spotlight/slide-${n}-${id}-1280.jpg 1280w`,
});

export const ABOUT = {
  eyebrow: 'About Us',
  title: 'Every Destination, One Trusted Travel Partner.',
  intro: 'Trusted by travellers since 2014, Smart Cabs is your go-to travel partner in Ludhiana for local rides, one-way journeys, round trips, airport transfers and outstation travel — backed by dependable 24/7 service.',
  image: { ...spot(1, '1695485106'), alt: 'Smart Cabs chauffeur helping a passenger with her luggage' },
  stats: [
    { value: '24X7', label: 'Available for bookings' },
    { value: '2 mins', label: 'Typical response time' },
    { value: '8', label: 'Vehicle types in our fleet' },
    { value: '4', label: 'Airports served from Punjab' },
  ],
  story: {
    title: 'Travel made simple, from Ludhiana to all over India',
    paragraphs: [
      'From a quick drop to Delhi Airport to a week-long family tour in the hills, we plan the ride around you. Tell us where you want to go, and we share the fare and confirm your trip.',
      'Our airport transfers run from anywhere in Punjab to Delhi, Chandigarh, Amritsar and Halwara airports, and back. Our tour packages take you to places like Kashmir, Manali, Shimla, Rishikesh and Jaipur.',
    ],
    image: { ...spot(2, '1941471617'), alt: 'Smart Cabs driver at the wheel' },
  },
  services: [
    { icon: 'navigation', title: 'One Way Service', text: 'Pay only for the drive you need, to any city.', to: '/#booking' },
    { icon: 'repeat', title: 'Round-Trip & Up-Down', text: 'Onward and return journeys planned together.', to: '/#booking' },
    { icon: 'plane', title: 'Airport Transfers', text: 'All Punjab to Delhi, Chandigarh, Amritsar and Halwara airports, and back.', to: '/#airport-transfers' },
    { icon: 'pin', title: 'Tour Packages', text: 'One Tour & Billion Memories. Experience All-India.', to: '/#tourist-places' },
  ],
  why: [
    { icon: 'clock', title: 'Always available', text: 'We are available 24X7 and respond within 2 mins.' },
    { icon: 'refund', title: '100% refund policy', text: 'Full refund if you cancel at least 24 HRS before pickup, or if a driver fails to arrive.' },
    { icon: 'shield', title: 'Your privacy matters', text: 'We keep your details private and end to end encrypted.' },
    { icon: 'users', title: 'A car for every group', text: 'Economic, Premium and Luxury cars, plus Tempo Travellers with 12, 17 and 26 seats.' },
    { icon: 'check', title: 'Per km pricing', text: 'Yes – we provide taxis on per kilometre charges.' },
    { icon: 'info', title: 'Monthly lucky draw', text: 'Every month one lucky passenger gets their full fare refunded.' },
  ],
  cta: {
    title: 'Ready to ride with Smart Cabs?',
    text: 'Book online, call us, or send a WhatsApp message – we are just a Call/Text away.',
    book: { label: 'Book a Ride', to: '/#booking' },
  },
};

/* ---------- Contact Us page ----------
   Uses only the contact details already published on this site. */
export const CONTACT_PAGE = {
  eyebrow: 'Contact Us',
  title: 'We are just a Call/Text away',
  intro: 'Call, WhatsApp or write to Smart Cabs for bookings, fares and trip enquiries. We are available 24X7 and respond within 2 mins.',
  emergency: 'If there is any Emergency, we suggest you to make a call',
  formTitle: 'Drop us a line!',
  formText: 'Send us your question or trip details and we will get back to you.',
  quickTitle: 'Looking to book?',
  quick: [
    { icon: 'navigation', label: 'One Way & Round-Trip fare', to: '/#booking' },
    { icon: 'plane', label: 'Airport transfers', to: '/#airport-transfers' },
    { icon: 'pin', label: 'Tour packages', to: '/#tourist-places' },
    { icon: 'info', label: 'Frequently asked questions', to: '/faq' },
  ],
};
