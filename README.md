# Smart Cabs (smartcabs.in): React rebuild

This is a faithful rebuild of the live site https://smartcabs.in/, which was made with the GoDaddy Website Builder. It uses React 18 and Vite 5 for the front end, and a small Express server that handles form submissions and serves the production build.

- `docs/AUDIT.md`: audit of the live site, the implementation checklist, and the decisions taken where the live site depends on GoDaddy services.
- `docs/ASSETS.md`: every downloaded asset, with its source URL.

## Requirements

Node.js 18 or newer. It was tested with Node 24.

## Run it

```bash
npm install
cp .env.example .env        # optional: fill in SMTP settings (see below)

npm run dev                 # dev: Vite on http://localhost:5173 + API on :3001 (proxied at /api)
npm run build               # production build -> dist/
npm start                   # production: site + API on http://localhost:3000 (PORT)
npm run preview             # build + start
```

In production, `npm start` serves `dist/` and the API from one Node process. For each route it writes the page's `<title>`, description, canonical and Open Graph tags into the HTML, so crawlers see the same meta tags as on the live site. Unknown paths return the "Page Not Found" page with HTTP status 404.

## Project structure

```
server/            Express API (form submission -> SMTP) + production static server
src/
  data/            all copy, links, form definitions, SEO meta (verbatim from the live site)
  components/
    layout/        PromoBanner, Header (+ mobile drawer), Footer, Layout
    sections/      Hero, Booking (One Way / Round-Trip tabs), Fleet, Spotlight, Travel (airports + tourist places), Countdown, Refund, Contact
    forms/         EnquiryForm, floating-label FormField, reCAPTCHA notice
    widgets/       SitePopup, CookieBanner, ChatWidget, FloatingActions (WhatsApp + Call Now)
    ui/            Icons (SVGs copied from the live site), Marquee
  hooks/           useEnquiryForm, useCountdown, usePageMeta, useFadeIn, useReveal
  pages/           Home, About, Faq (hash routes #/category/question), NotFound
  styles/          global.css (fonts, tokens, breakpoints, type scale, buttons)
public/            assets (images, video, fonts), manifest, robots.txt, sitemap.xml
```

## Redesign (December 2026)

The header, hero, colours, fonts and images are unchanged from the original site. Everything below the hero was redesigned at the owner's request:

- **Booking:** One Way and Round-Trip are one card with animated tabs. You can switch with the mouse or the arrow keys, and the form keeps its values. Fields are grouped (Trip details / Onward / Return / Your details). Next to the card is a dark panel with the key facts and Call Now / WhatsApp buttons.
- **Our Fleets:** cards with category badges, image zoom on hover, and filter chips (All / Luxury / Premium / Economic / Group Travel).
- **Tour Packages:** the slideshow has arrows and dots, and pauses on hover.
- **Our Services – "Your Travel, Our Priority"** (replaced the 32-route "To Delhi Airport" list, December 2026):
  - **Airport Transfers:** four cards with an airport photo. They cover Delhi, Chandigarh, Amritsar and Halwara airports, each "All Punjab to … & Vice Versa".
  - **Popular Tourist Places:** ten photo cards, in this order: Kashmir, Manali, Chandigarh, Rishikesh, Mussoorie, Shimla, Dharamshala, Dalhousie, Jaipur, Amritsar.
  - **Responsive layout** (follows the owner's desktop / tablet / mobile reference):
    - Desktop (1025 px and up): airports 4 per row (photo on top, text and arrow below); places 5 per row.
    - Tablet (768–1024 px): airports 2 per row; places 3 per row, with the 10th place shown as a full-width banner so the grid has no gaps.
    - Mobile (320–767 px): airports 2 per row; places 2 per row. Cards, headings and spacing are smaller, and the CTA button is full width.
    - Hover lift and zoom apply only on devices with a mouse. Touch screens get a press effect instead.
  - Every card opens WhatsApp with a pre-filled enquiry for that airport or destination. This is the same booking channel the fleet cards use.
  - "Book Your Ride Today" scrolls to the booking form.
  - The footer links "Airport Transfers" (`/#services`) and "Tourist Places" (`/#tourist-places`) replace "Delhi Airport Pricing".
  - Edit the cards in `TRAVEL` in `src/data/site.js`. Each photo's credit is listed under "Photo credits" in the section, and in `docs/ASSETS.md`.
- **Countdown, refund policy and contact:** rebuilt as cards. The refund wording is unchanged. The contact form is always visible, and the map is rounded with a "Get directions" button.
- **Call Now** (dials +91 94644 19801) appears in:
  - the header (an icon on mobile);
  - the hero;
  - the booking panel;
  - the contact card;
  - the footer;
  - a floating pill at the bottom left.
- **Floating WhatsApp** button at the bottom right, stacked above the chat bubble.
- **New footer:**
  - a 24X7 call-to-action strip;
  - brand and tagline;
  - social icons;
  - quick links (they jump to sections, even from the FAQ page);
  - services;
  - contact details.
- **FAQ page:**
  - a dark header card with a search box (it searches questions and answers);
  - category buttons, a sticky sidebar on desktop;
  - questions that open and close in place;
  - a "Still have questions?" card with Call Now / WhatsApp.

  The original links (`/faq#/per-km-scheme` and `/faq#/per-km-scheme/per-km-available`) still work: they open that category or answer. The FAQ now has 16 questions in 6 categories. Each new answer restates information already on the site (services, airports, fleet, routes, refund policy, lucky draw, response time). The original "Per km available" answer is kept word for word. Edit or add questions in `FAQ` in `src/data/site.js`.
- **About Us page** (`/about`, added December 2026):
  - Linked from the header menu (Home | About Us | FAQ), the mobile drawer and the footer.
  - Contents:
    - an intro with Book a Ride / Call Now buttons;
    - a key-facts strip (24X7, 2-min response, 8 vehicle types, 4 airports);
    - a "Who we are" section;
    - service cards that link to the matching home-page sections;
    - six "Why choose us" points;
    - a call-to-action band with Book, Call and WhatsApp.
  - All text restates information already on the site. No founding year, customer numbers or team details were invented. Add your own story in `ABOUT` (`src/data/site.js`).
  - The page has its own title, description and canonical tag (`src/data/seo.js`) and is listed in `public/sitemap.xml`.
- Sections fade in as they scroll into view. With reduced motion turned on, they appear without animation.
- Removed: the GoDaddy placeholder texts ("...", "Add a description about this category", "Add a footnote if this applies to your business", "More").

### Social links: owner action needed

Paste your profile URLs into `SOCIAL_LINKS` in `src/data/site.js`:

```js
export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/…' },
  { name: 'Facebook',  href: 'https://www.facebook.com/…' },
  { name: 'YouTube',   href: 'https://www.youtube.com/@…' },
];
```

An icon appears in the footer only once its URL is filled in, so there are never dead links.

## Forms: backend configuration (required for live use)

The live site sends its forms (One Way "Get Fare", Round-Trip "Get Fair", Contact "Drop us a line!") through GoDaddy's private form service. Its chat bubble uses a third-party service, Re:amaze. Neither can be reused outside GoDaddy. This rebuild posts every form to its own endpoint, `POST /api/forms/:formId`. That endpoint validates the input with the same rules and messages as the live site, then emails the submission to the owner.

Set the following in `.env`:

| Variable | Purpose |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Any SMTP account, e.g. Gmail app password, Zoho, Brevo, SES |
| `MAIL_TO` | Address that receives enquiries |
| `MAIL_FROM` | Sender address (defaults to `SMTP_USER`) |
| `RECAPTCHA_SECRET` + `VITE_RECAPTCHA_SITE_KEY` | Optional Google reCAPTCHA v3. These keys belong to the owner's Google account; the live site's keys are GoDaddy's and cannot be reused. Set both, or neither. |

**If SMTP is not configured, nothing is faked.** The API answers `503`, and the form shows the live site's error text: "Something went wrong while sending your message, please try again later". The visitor's input stays in the form. Each email has the visitor's address as Reply-To, so the owner can answer directly.

There is also a hidden honeypot field, `_app_id` (the same name the live forms use), to block simple bots. The API rejects malformed or oversized bodies with a JSON error.

## Verified for the redesign

All 83 site checks pass at 1440, 1024, 768, 425, 390, 375 and 320 px (the same suite covers the FAQ):

- Tabs: switching by mouse and keyboard; typed values are kept.
- Validation on every form.
- The 503 error message, with a call link.
- Fleet filters.
- The Our Services section: card names, order and WhatsApp links; all 14 photos load; cards per row at each width; images use `object-fit: cover`; no clipped text; the mobile CTA is full width; no card overflows; the CTA scrolls to the booking form; photo credits.
- Slideshow controls, the hours toggle and the directions link.
- Call Now and WhatsApp links, and that the floating WhatsApp button doesn't overlap the chat bubble.
- Footer section links from the FAQ page.
- The mobile menu.
- No sideways scrolling on mobile.
- No hidden scroll-reveal content.

On the production build, a round-trip booking was sent end to end through a local mail server. The success message appeared, and the email labels the Onward and Return legs separately. There are no console errors other than the expected 503 when SMTP isn't configured.

## Verified for the original replica (before the redesign)

- Pixel comparison against the live site at 1440, 1024, 768 and 390 px. Every text element on the home page lies within 0–6 px of its live position at all four widths. The FAQ and 404 pages are within 1 px at 1440.
- No console errors and no failed requests on any page. The one exception is the deliberate 503 when a form is submitted without SMTP settings.
- All 15 images and the hero video load. There are no empty links; internal links return 200; external links open in a new tab.
- Popup:
  - shows on load;
  - Close or the CTA sets a cookie for 1 day;
  - stays hidden after reload.
- Cookie banner: slides in; Accept and Decline set cookies for 60 days.
- Mobile drawer: opens and closes, locks page scrolling, and closes when a link is used.
- Business hours expand to the full week, with today in bold.
- "Drop us a line!":
  - desktop: the form slides over the info panel;
  - mobile: it opens inline;
  - Cancel closes it.
- Validation messages, focus on the first invalid field, and the "Sending" label while a form is sending.
- The success messages appear only after delivery is confirmed. This was tested end to end against a local SMTP server; the emails arrived with HTML escaped and Reply-To set.
- FAQ: category and answer views via the hash, back links, browser Back/Forward.
- 404 page, and its "Go To Home Page" link.

## Known differences from the live site (intentional, documented)

The redesign above changes everything below the hero. The notes below still apply.


- The GoDaddy freemium ad bar and the "Powered by GoDaddy Airo" footer badge are not reproduced. The footer is therefore about 27 px shorter.
- The live Google Maps widget is broken: it shows "Oops! Something went wrong". The rebuild shows a working keyless Google Maps embed of the same address, with a "Get directions" button.
- The chat bubble opens a local "Contact Us" panel that sends through the same email API, instead of Re:amaze.
- GoDaddy analytics are not included, so the cookie banner's Accept and Decline only record the visitor's choice.
- Fleet images have alt text (the vehicle name). On the live site they have none.
- The countdown is past its end date (30 Nov 2026), so it shows the live "complete" state ("Here is the WINNER / will be announced soon"). To start a new countdown, change `COUNTDOWN.startDate` and `endDate` in `src/data/site.js`.
- Copy is reproduced exactly as published, including its typos and quirks, because the brief was an exact replica:
  - "Get Fair";
  - "Swift Dezire";
  - "We Announces …";
  - (the "DELHI TO DELHI" route link and duplicate route numbers went away with the route list);
  - (the GoDaddy placeholder footnotes were removed in the redesign).

  All copy lives in `src/data/site.js` and can be corrected there.
