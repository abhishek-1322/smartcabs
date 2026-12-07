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
    sections/      Hero, One Way, Round-Trip, Spotlight, Menu/Pricing, Countdown, Refund, Contact
    forms/         EnquiryForm, floating-label FormField, reCAPTCHA notice
    widgets/       SitePopup, CookieBanner, ChatWidget
    ui/            Icons (SVGs copied from the live site), Marquee
  hooks/           useEnquiryForm, useCountdown, useMediaQuery, usePageMeta, useFadeIn
  pages/           Home, Faq (hash routes #/category/question), NotFound
  styles/          global.css (fonts, tokens, breakpoints, type scale, buttons)
public/            assets (images, video, fonts), manifest, robots.txt, sitemap.xml
```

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

## Verified (see the transcript / test scripts used during the build)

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

- The GoDaddy freemium ad bar and the "Powered by GoDaddy Airo" footer badge are not reproduced. The footer is therefore about 27 px shorter.
- The live Google Maps widget is broken: it shows "Oops! Something went wrong". The rebuild shows a working keyless Google Maps embed of the same address, with the same "Get directions" button.
- The chat bubble opens a local "Contact Us" panel that sends through the same email API, instead of Re:amaze.
- GoDaddy analytics are not included, so the cookie banner's Accept and Decline only record the visitor's choice.
- Fleet images have alt text (the vehicle name). On the live site they have none.
- The countdown is past its end date (30 Nov 2026), so it shows the live "complete" state ("Here is the WINNER / will be announced soon"). To start a new countdown, change `COUNTDOWN.startDate` and `endDate` in `src/data/site.js`.
- Copy is reproduced exactly as published, including its typos and quirks, because the brief was an exact replica:
  - "Get Fair";
  - "Swift Dezire";
  - "We Announces …";
  - the Ludhiana route links "DELHI TO DELHI";
  - Abohar is numbered "22";
  - "Add a footnote if this applies to your business".

  All copy lives in `src/data/site.js` and can be corrected there.
