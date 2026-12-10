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

In production, `npm start` serves `dist/` and the API from one Node process. On Vercel, the static files in `dist/` and the function in `api/` do the same job. Either way, each page's raw HTML already carries its own SEO tags (see "SEO" below). Unknown paths return the "Page Not Found" page with HTTP status 404.

## SEO

- **Per-page tags.** Each page's title, description, canonical, Open Graph and Twitter tags live in `src/data/seo.js`.
  - `server/seo-html.js` writes them into the HTML.
  - `npm run build` runs `scripts/prerender.js` after Vite. It writes `dist/index.html`, `about.html`, `contact.html`, `faq.html` and `404.html`, each with its own tags.
  - `vercel.json` (`cleanUrls`) makes Vercel serve `/about` from `about.html`.
  - The Express server (`npm start`) renders the same tags itself.
  - In the browser, `usePageMeta` keeps them in sync while you click between pages.
- **Adding a page.** Add a route in `src/App.jsx` and an entry in `PAGE_META`. The build then creates its HTML file. Also add it to `public/sitemap.xml`.
- **Unknown paths** get `404.html` with status 404 and `noindex`.
  - `/photo-credits` is in this group: the page works, but it has no `PAGE_META` entry.
- **Business details for Google.** `index.html` contains a schema.org `LocalBusiness` block: name, phones, address, map coordinates, 24x7 hours, India as the service area.
  - No price range, social profiles or reviews are included: there is no verified data for them yet.
- **Assumes the smartcabs.in domain.** The canonical links, `sitemap.xml`, `robots.txt` and the business block all use `https://smartcabs.in`.
- **Owner tasks (outside the code):**
  1. Point the smartcabs.in domain at the Vercel project.
  2. Add the site to Google Search Console and submit `https://smartcabs.in/sitemap.xml`.
  3. Claim or create the Google Business Profile for Smart Cabs, Civil City, Ludhiana, with the same name, phone and address as the site.

## Project structure

```
server/            Express API (form submission -> SMTP) + production static server
scripts/           prerender.js: per-page HTML with SEO tags after vite build
                   handleForm.js is shared with the Vercel function; mail-test.js checks SMTP
api/forms/         Vercel serverless function for POST /api/forms/:formId
src/
  data/            all copy, links, form definitions, SEO meta (seo.js)
  components/
    layout/        PromoBanner, Header (+ mobile drawer), Footer, Layout
    sections/      Hero, Booking (One Way / Round-Trip tabs), Fleet, Spotlight, Travel (airports + tourist places + holy places), Countdown, Refund, Contact
    forms/         EnquiryForm, floating-label FormField, reCAPTCHA notice
    widgets/       SitePopup, CookieBanner, ChatWidget, FloatingActions (WhatsApp + Call Now)
    ui/            Icons (SVGs copied from the live site), Marquee
  hooks/           useEnquiryForm, useCountdown, usePageMeta, useFadeIn, useReveal
  pages/           Home, About, Contact, Faq (hash routes #/category/question), NotFound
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
  - **Holy Places & Religious Destinations** (added December 2026, `#holy-places`): ten photo cards with the same design and responsive grid as the tourist places (5 per row on desktop, 3 on tablet with the last as a wide banner, 2 on phones). In order: Kedarnath, Haridwar (Har Ki Pauri), Vaishno Devi, Kashi Vishwanath, Ayodhya Ram Mandir, Badrinath, Golden Temple, Jagannath Puri, Somnath, Tirupati Balaji. Each opens WhatsApp with "I want to BOOK A CAB TO …". The photos are HD Wikimedia Commons images (see `docs/ASSETS.md`). The Ayodhya card shows a gateway inside the temple complex, because Commons has no freely licensed photo of the main temple building yet. Long names wrap to a second line instead of being cut off.
  - **Responsive layout** (follows the owner's desktop / tablet / mobile reference):
    - Desktop (1025 px and up): airports 4 per row (photo on top, text and arrow below); places 5 per row.
    - Tablet (768–1024 px): airports 2 per row; places 3 per row, with the 10th place shown as a full-width banner so the grid has no gaps.
    - Mobile (320–767 px): airports 2 per row; places 2 per row. Cards, headings and spacing are smaller, and the CTA button is full width.
    - Hover lift and zoom apply only on devices with a mouse. Touch screens get a press effect instead.
  - Every card opens WhatsApp with a pre-filled enquiry for that airport or destination. This is the same booking channel the fleet cards use.
  - "Book Your Ride Today" scrolls to the booking form.
  - The footer links "Airport Transfers" (`/#services`) "Tourist Places" (`/#tourist-places`) and "Holy Places" (`/#holy-places`) replace "Delhi Airport Pricing".
  - Edit the cards in `TRAVEL` in `src/data/site.js`. Each photo's credit is listed on the "Photo Credits" page (`/photo-credits`, linked from the footer; the link was taken out of the section at the owner's request), and in `docs/ASSETS.md`.
- **Countdown, refund policy and contact:** rebuilt as cards. The refund wording is unchanged. The contact form is always visible, and the map is rounded with a "Get directions" button.
- **Call Now** (dials +91 94644 19801) appears in:
  - the header (an icon on mobile);
  - the hero;
  - the booking panel;
  - the contact card;
  - the footer;
  - a floating pill at the bottom left.
- **Floating buttons:** WhatsApp at the bottom right and Call Now at the bottom left. These are the only floating buttons: the "Contact Us" chat bubble was removed at the owner's request (December 2026). Visitors use WhatsApp, Call Now or the Contact form instead.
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
- **Contact Us page** (`/contact`, added December 2026):
  - In the menu (Home | About Us | Contact Us | FAQ), the mobile drawer and the footer. The footer "Contact Us" link now opens this page; the home page keeps its own contact section.
  - Contents:
    - a dark intro with Call Now / WhatsApp buttons;
    - four contact cards: both phone numbers, WhatsApp chat, address with directions, and 24X7 hours;
    - the "Drop us a line!" form (the existing `contact` form and email API, so it shows the same honest error until SMTP is configured);
    - quick links to booking, airport transfers, tour packages and the FAQ;
    - an emergency call card;
    - the map with a directions card.
  - Only contact details already on the site are used. The site has no business email address, so none is shown.
  - Own title, description and canonical tag; listed in the sitemap.
- **Mobile heading sizes** (December 2026): below 768 px, section headings are 26 px (24 px under 375 px), the home hero title is 32 px (28 px), and card headings are 20–22 px. The shared sizes are set once in `src/styles/global.css` (`--fs-lg`, `--fs-xl`, `--fs-xxl`); page titles that use `clamp()` have matching minimums. Tablet and desktop sizes are unchanged.
- **"Deep" theme preview** (December 2026, not yet the default):
  - `/?theme=deep` turns on a richer, slightly darker version of the site; `/?theme=default` switches back. The choice is remembered in `localStorage` (`sc-theme-preview`) while browsing, so you can click through every page.
  - Changes: deeper gold (`#D4AF37`) for buttons and highlights, warmer cream backgrounds, darker body text, and Our Fleets as a dark section. Layout and content are unchanged.
  - Files: `src/theme.js` (the switch, runs before React so there is no flash) and `src/styles/theme-deep.css` (every rule scoped to `html[data-theme='deep']`). Without the parameter the site is pixel-identical to before.
  - To make it permanent: move the token values into `:root` in `src/styles/global.css`, drop the `html[data-theme='deep']` prefix from the other rules, and delete `src/theme.js` and its import in `src/main.jsx`.
- **Navigation bar** (redesigned December 2026):
  - It stays pinned to the top while scrolling. Once you scroll, it gets a frosted white background and a shadow. Its height stays the same, so the page never jumps.
  - Logo: the new "SMART CABS – Taxi Service" logo (2026-12-10) is shown beside the "Smart Cabs / All Over India Service" text. It's 52 px tall on desktop, 40 px on tablets and phones, and 32 px below 375 px. The same logo appears in the mobile menu, the footer and the welcome popup, and is the link-preview image. The favicons and app icons are made from the same logo: its "TAXI" sign with "SMART / CABS" stacked on navy. The old logo has been removed completely. File details are in `docs/ASSETS.md`.
  - Desktop (1025 px and up): logo with the "Smart Cabs" name, the menu as a centred pill bar (the current page is dark with gold text), and the Call Now pill.
  - Tablet and mobile (1024 px and below): only the menu button and the logo with the name. There are no call or WhatsApp buttons in the bar; those are in the slide-in menu and the floating buttons.
  - The mobile menu slides in from the left over a dark backdrop. It has the logo, the page links, Call Now / WhatsApp buttons and the address, and closes with ✕, Esc, or a tap on the backdrop.
  - The home hero now renders below the header instead of inside it, so the bar can stay pinned.
  - Section links (for example "/#fleet" from another page) land 15 px below the bar. `ScrollManager` ignores the sections' temporary fade-in offset, and `scroll-padding-top` leaves room for the bar.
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

### Email (GoDaddy SMTP)

Form emails go out through the GoDaddy Professional Email mailbox **info@smartcabs.in**:

| Variable | Value |
|---|---|
| `SMTP_HOST` | `smtpout.secureserver.net` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `info@smartcabs.in` |
| `SMTP_PASS` | the mailbox password |
| `MAIL_FROM` | `Smart Cabs Website <info@smartcabs.in>` (it must be the mailbox you log in with, because GoDaddy refuses other sender addresses) |
| `MAIL_TO` | `info@smartcabs.in` |

**Running locally, or on your own Node host (`npm start`):**
1. Run `cp .env.example .env`. The GoDaddy values are already filled in.
2. Put the password in `SMTP_PASS`.
3. Run `npm run mail:test` to check the login only, or `npm run mail:test -- --send` to also send a test email to `MAIL_TO`.

**Vercel:**
- The Express server doesn't run on Vercel, so `api/forms/[formId].js` handles the same endpoint as a serverless function, with the same validation and mailer (`server/handleForm.js`).
- Add the seven variables in Project → Settings → Environment Variables, for Production (and Preview if wanted), then **redeploy**. Variables only apply to new deployments.
- Until they're set, the function answers `503`, and the form shows the error message.

**Troubleshooting:**
- `535` / authentication failed: wrong password, or SMTP sign-in is turned off for the mailbox in GoDaddy's Email & Office dashboard.
- Timeout or connection refused: try `SMTP_PORT=587` with `SMTP_SECURE=false`.
- Mail lands in spam: make sure the domain's SPF TXT record includes `include:secureserver.net`.
- Never commit `.env`; it's in `.gitignore`.

There is also a hidden honeypot field, `_app_id` (the same name the live forms use), to block simple bots. The API rejects malformed or oversized bodies with a JSON error.

## Verified for the redesign

All 99 site checks, 20 About-page checks and 26 Contact-page checks pass at 1440, 1024, 768, 425, 390, 375 and 320 px (the same suite covers the FAQ):

- Tabs: switching by mouse and keyboard; typed values are kept.
- Validation on every form.
- The 503 error message, with a call link.
- Fleet filters.
- The Our Services section: card names, order and WhatsApp links; all 24 photos load; cards per row at each width; images use `object-fit: cover`; no clipped text; the mobile CTA is full width; no card overflows; the CTA scrolls to the booking form; no credits link in the section; the /photo-credits page lists all 24 credits.
- Slideshow controls, the hours toggle and the directions link.
- Call Now and WhatsApp links, and that the floating WhatsApp and Call Now buttons sit at the bottom corners with no chat bubble.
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
- Cookie banner: **currently hidden** (commented out in `src/components/layout/Layout.jsx`; the component is kept). When enabled it slides in; Accept and Decline set cookies for 60 days.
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
- The live site's Re:amaze chat bubble is not included. It was first rebuilt as a local "Contact Us" panel, then removed at the owner's request. The `message` form went with it, so `/api/forms/message` now returns 404.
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
