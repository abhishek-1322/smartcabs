# Smart Cabs — Live Website Audit & Implementation Checklist

Source of truth: https://smartcabs.in/ (audited 2026-12-07)

## 1. Platform findings

| Item | Finding |
|---|---|
| Builder | GoDaddy Website Builder 8 ("Airo"), theme `Theme27`, paint job `LIGHT_COLORFUL` |
| Rendering | Server-rendered HTML + atomic CSS (`c1-*` classes) + GoDaddy UX widget JS (`UX.7.3.8.js`) |
| Animation libs | None (no GSAP/AOS/Swiper). All motion is plain CSS transitions/keyframes + small inline widget scripts (`FadeIn`, `MarqueeScript`, `PopupWidgetScript`, `CookieBannerScript`, `CountdownScript`) |
| Fonts | Lora 400/700 (body, UI), Playfair Display 400/700 (display headings), Kaushan Script 400 ("Tour Packages"). Lato is loaded but not used visibly |
| Breakpoints | `<768` mobile · `768–1023` tablet · `1024–1279` (container 984) · `1280–1535` (container 1160) · `≥1536` (container 1280, type scale steps up) |
| Theme colour | `#ebd26d` (`theme-color`, manifest) |

### Colour palette (measured)
| Token | Value | Usage |
|---|---|---|
| primary | `rgb(235,210,109)` #EBD26D | promo bar, buttons, section fills, cookie banner, chat button |
| primary-hover (light) | `rgb(251,239,201)` | hero CTA hover |
| primary-hover | `rgb(235,212,124)` | form/popup/contact buttons hover |
| primary-hover (spotlight) | `rgb(225,203,123)` | spotlight CTA hover |
| cream | `rgb(252,243,218)` #FCF3DA | page bg, spotlight, refund, contact info, footer (home), mobile drawer |
| tagline gold | `rgb(246,220,115)` | hero H1 |
| gold | `rgb(166,148,75)` | "One Way Service" heading |
| link gold | `rgb(133,118,58)` / hover `rgb(80,70,32)` | links, small section labels |
| nav gold | `rgb(127,113,52)` / hover `rgb(72,64,29)` | header phone, nav hover, footer links |
| nav underline | `rgb(153,136,69)` | active nav underline |
| ink | `rgb(21,21,21)` / `rgb(22,22,22)` / `rgb(27,27,27)` | headings, dark buttons |
| body grey | `rgb(94,94,94)` / `rgb(87,87,87)` | body copy |
| on-primary body | `rgb(61,58,50)` | body copy on yellow sections |
| error | `rgb(239,0,0)` | form errors |
| input border | `rgb(226,226,226)` (light sections) / `rgb(0,0,0)` (yellow section) |

### Type scale (px) — mobile / ≥768 / ≥1280 / ≥1536
| Role | Sizes |
|---|---|
| xxlarge (hero H1) | 40 / 48 / 62 / 64 |
| xlarge (section headings, spotlight H1) | 32 / 38 / 44 / 48 |
| large (H3 "Our Fleets", banner heading) | 28 / 30 / 32 / 36 |
| mlarge (H4, phone) | 22 / 22 / 22 / 24 |
| body | 16 / 16 / 16 / 18 |
| small | 14 / 14 / 14 / 16 |
| xsmall | 12 / 12 / 12 / 14 |

## 2. Pages & routes

| Route | Title | Meta description | Notes |
|---|---|---|---|
| `/` | Smart Cabs | "fastest safe reliable TAXI services in ludhiana …" (verbatim) | 12 sections + popup + cookie banner + chat |
| `/faq` | Smart Cabs | "Explore Smart Cabs FAQ for insightful answers…" | FAQ widget with hash routes |
| `/faq#/per-km-scheme` | — | — | FAQ category view |
| `/faq#/per-km-scheme/per-km-available` | — | — | FAQ article view |
| `/ols/products` | — | — | Listed in `sitemap.ols.xml` but serves the homepage (no online store) — not a real page |

## 3. Global components

- [x] **Promo bar** (`#EBD26D`): seasonal "fall leaves" SVGs left/right, text "Get 20% off till 31st Oct, on your 1st RIDE!" uppercase, letter-spacing 2px. Wraps to 2 lines on mobile; SVGs hidden <768? (kept, match screenshot).
- [x] **Header (desktop ≥1024)**: centered round logo 96×91, phone `+91 9464419801` right (22px gold, `tel:`), nav `HOME | FAQ` (14px, 3px tracking, uppercase); active item underlined (1px `rgb(153,136,69)`), hover colour `rgb(127,113,52)`.
- [x] **Header (mobile/tablet <1024)**: phone on top centered, hamburger (40px) left, logo center (84×80).
- [x] **Mobile drawer**: full-screen fixed, cream bg, slides in from left (`transform 0.3s ease-in-out`), close X top-right, links 22px uppercase 3px tracking, active bold.
- [x] **Footer**: "Home" link, SMART CABS (bold), address, two `tel:` links, copyright left, "Powered by" right. Home page footer bg cream; FAQ page footer bg yellow.
- [x] **Site popup** (site-wide, shown on load — delay 0s): 600px wide modal, overlay `rgba(0,0,0,.6)`, logo banner image, "24X7 Hrs Available", "We are just a Call/Text away", CTA "Give us a shout" → WhatsApp. Close X or CTA sets cookie (1 day) so it doesn't reappear.
- [x] **Cookie banner**: bottom-right 400px yellow card slides up (`transform 1s ease-in`, 200ms after load), Decline/Accept dark buttons; sets `cookie_warning_dismissed` (+ `cookie_terms_accepted` on accept) for 60 days.
- [x] **Chat button**: fixed bottom-right 58px yellow circle with speech-bubble icon, hover lifts 4px; opens a contact panel. (Original = Reamaze/GoDaddy Conversations — see §7.)

## 4. Home page sections (in order)

1. [x] **Hero** — rounded (12px) media box 700px tall (630 mobile), muted autoplay looping video (`hero-2288604438.mp4`) + 30% black overlay; "WELCOME" (16px gold, 2px tracking), H1 "Your Personal Chauffeur, Just a Tap Away" (Playfair, gold), sub "All Over INDIA Service / **+91 7059223000**", CTA "Book Reliable Taxi Service" → `/`. Hero text fades in (`opacity 1.2s ease-in-out`) when in view.
2. [x] **One Way Service** (white) — H2 gold 44px tracking 5.5px; H4 "Chandigarh, Amritsar & Delhi Airport (24x7)"; "!" ; form "Get Fare": From*, To*, Date & Time (textarea), Name*, Phone*, Email*; reCAPTCHA notice; yellow SUBMIT. 2 columns ≥1024, 1 column below.
3. [x] **Round-Trip & Up-Down** (yellow) — 2-col: intro left ("We respond within 2 mins" / "If there is any Emergency…"); form "Get Fair" right: From*, To*, Date & Timing, From*, To*, Date & Time, Name*, Phone*, Email*; black full-width SUBMIT; notice below.
4. [x] **Tour Packages spotlight** (cream) — "Tour Packages" Kaushan Script 32px uppercase; H1 "One Tour & Billion Memories. / Experience All-India" (Playfair 44); 5-image cross-fade slideshow (opacity 1s, ~7s per slide); "We keep your details private and end to end encrypted"; CTA "Book Your Ride Now" → WhatsApp; infinite marquee "- Don't just travel, Discover the soul of Incredible India" (Playfair 700 32px/20px mobile, `scrollingMarquee` linear infinite, pauses on hover).
5. [x] **Menu / Price List – Our Fleets** (white) — 8 vehicle cards (3 cols ≥1024, 2 cols tablet, 1 col mobile): image 4:3, title + category (Luxury/Premium/Economic/"12,17,26 Seats"), "Book" link → WhatsApp with prefilled vehicle text; footnote "Add a footnote if this applies to your business".
6. [x] **Countdown banner** — background photo with 24% dark overlay. Countdown start 2026-10-29, end 2026-11-30 (epoch ms 1793343600000 / 1796112000000). Running state: "We Announces Lucky winner at the end of every month!", Punjabi sub-text, DD/HH/MM/SS tiles. Complete state (current): "Here is the WINNER" / "will be announced soon".
7. [x] **Return and Refund Policy** (cream) — rich text with bold, ordered and unordered lists (verbatim).
8. [x] **Contact Us** split (cream info left / map right): intro, "Smart Cabs", address, `tel:` phone, Hours with "Open today 09:00 a.m. – 09:00 a.m." collapsible to full week table (arrow rotates 0.33s), "Drop us a line!" reveals contact form (slides in `transform .8s`): Name, Email*, Message, SEND + Cancel. Map with "Get directions" → `https://www.google.com/maps?daddr=Civil+City,+Ludhiana,+PB+141001,+India`.
9. [x] **Pricing – To Delhi Airport** (yellow) — 32 route cards (3 cols), title + number, "Enquire" link → WhatsApp (URLs verbatim, incl. live quirks: item 1 links "DELHI TO DELHI", items 4–32 reuse the Chandigarh text, item 13 shows "22"), footnote "More".
10. [x] **Footer** (cream).

## 5. FAQ page
- [x] Section label "Frequently Asked Questions", description, category grid (offset 1/6, 1/3 width columns): category "Per Km Scheme" (link) with question "Per km available".
- [x] Category view (`#/per-km-scheme`): "◂ All Categories", category heading, questions list with dividers.
- [x] Article view (`#/per-km-scheme/per-km-available`): "◂ Per Km Scheme", title, body "yes we do provide taxi on per kilometer charges".

## 6. Interactions & validation (measured on live)
- Floating labels: label 16px → 12px at top 8px on focus/filled, colour → link gold (or ink on yellow); focus ring `inset 0 0 0 1px currentColor`.
- Required: "Please fill in this required field"; phone: "Please enter a valid phone number."; email: "Please enter a valid email address."; errors in red 16px under fields.
- Submit label while sending: "Sending". Success texts: job-posting forms "Thank you for applying! We look forward to getting to know you better."; contact form "Thank you for your inquiry! We will get back to you within 48 hours."; chat "Thanks for the message. We'll get back to you as soon as we can."; failure: "Something went wrong while sending your message, please try again later".
- Hover states: links darken; buttons change bg (values in palette); chat button lifts.

## 7. External dependencies (documented, not faked)
| Live dependency | Local replacement | Config needed |
|---|---|---|
| GoDaddy form API (`contact.apps-api.instantpage.secureserver.net`) + reCAPTCHA v3 | Local Express endpoint `POST /api/forms/:formId` that validates and emails the owner via SMTP | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`, `MAIL_FROM` in `.env`. Without them the API returns 503 and the UI shows the live site's error message. Optional `RECAPTCHA_SECRET` + `VITE_RECAPTCHA_SITE_KEY` |
| Reamaze / GoDaddy Conversations chat | Local chat panel posting to the same form API (`formId=message`) | same SMTP config |
| Google Maps JS API (broken on live: `InvalidClientIdMapError`) | Keyless Google Maps embed iframe for the same address | none |
| GoDaddy "Freemium" ad bar + "Powered by GoDaddy Airo" badge | Ad bar omitted (GoDaddy-injected advertising). "Powered by" badge omitted (GoDaddy branding, not the business's) | — |
| GoDaddy analytics (`scc-c2`, `tccl`) | Omitted | — |
| WhatsApp, `tel:` links | Identical URLs | — |

## 8. Assets
All original assets downloaded to `public/assets` (see `docs/ASSETS.md`). None substituted.
