# Assets inventory

Every image, video and font below was downloaded from the live site's own CDN (`img1.wsimg.com` / `blobby.wsimg.com`), using the **same crop and resize parameters the live pages request**. Nothing was redrawn, re-cropped or substituted. Total size: about 14 MB, of which the hero video is 9 MB.

Base paths used for downloads:

- `B = https://img1.wsimg.com/isteam/ip/16a156f5-20fb-47e2-85b7-d45f39e08881`: images the owner uploaded
- `G = https://img1.wsimg.com/isteam/getty`: stock images licensed through the website builder (see the licensing note at the end)

## Brand (`public/assets/images/brand/`)

**Current logo (2026-12-10).** "SMART CABS – Taxi Service – Safe Journey Smart Choice", supplied by the owner as a 2135×736 PNG on a white background. The original is kept in `docs/brand/logo-2026-source.png`; it isn't deployed.

How the files were made (Pillow):
- The near-white area touching the image edge was made transparent. The white "SMART" letters are enclosed by the navy outline, so they stay white.
- Pixels with a darkest channel of 243 or more became fully transparent; between 200 and 243 they got partial transparency, with the colour corrected so there's no white halo on dark backgrounds.
- A 1–8 px empty margin was trimmed, giving 2134×694 (ratio 3.075).

| File | Size | Used for |
|---|---|---|
| `logo-2026-200/400/600/1200.webp` | 200–1200 px wide, transparent | header, mobile menu, footer, welcome popup (`LOGO` in `src/data/site.js`, served with `srcset`/`sizes`) |
| `logo-2026-600.png` | 600×195, transparent | `logo` in the schema.org business data (`index.html`) |
| `og-image-2026.jpg` | 1200×630, logo on white | og/twitter link-preview image |

| `favicon-2026-16/24/32/48/64.png` | square, rounded, transparent corners | browser-tab favicons (`index.html`) |
| `icon-2026-57 … 180.png` | square, opaque | apple-touch icons (`index.html`) |
| `icon-2026-192.png`, `icon-2026-512.png` | square, opaque | web app manifest (`public/manifest.webmanifest`) |

**Square icons.** The full logo is 3:1 and shrinks to an unreadable streak at 16–32 px. So the icons are built from parts of the logo itself, on the logo's navy (rgb 0, 24, 61):
- the yellow "TAXI" roof sign;
- the white "SMART" lettering;
- the yellow "CABS" lettering, stacked under "SMART".

Nothing was redrawn. Favicons have rounded corners; the apple-touch and manifest icons are full squares, because phones apply their own rounding.

**Old logo removed (2026-12-10, owner's request).** These files were deleted, with no references left:
- the round logo `logo-original.png` and `logo-96x91/192x182/288x273.png`;
- `favicon-16…64.jpeg` and `favicon-original.jpeg`;
- `icon-57…512.png`;
- the old popup banner folder `popup/`.

They remain in git history.

The icons and favicons are not exactly square (for example 541×512). The CDN serves them that way to the live site too.

## Hero video (`public/assets/video/`)

| File | Details | Source |
|---|---|---|
| `hero-2288604438.mp4` | H.264, 1280×720, 14 s, muted loop | `https://blobby.wsimg.com/getty/videos/2288604438` |

## Tour Packages slideshow (`public/assets/images/spotlight/`)

Five slides (Getty IDs 1695485106, 1941471617, 1470569305, 1044377038, 2253846066). Each comes in three widths: `-806.jpg`, `-1280.jpg` and `-large.jpg` (about 2120 px wide, or the original width if smaller). Source: `G/<id>/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:<w>`.

## Fleet (`public/assets/images/fleet/`)

There is a 360 px (1×) and a 720 px (2×) file for each vehicle, cropped exactly as on the live site:

| Vehicle | Original upload | Crop |
|---|---|---|
| Innova Hycross | `WhatsApp Image 2026-10-31 at 00.59.38-278ed66.jpeg` | `cr=t:12.59%,l:0%,w:100%,h:68.04%` |
| Innova Crysta | `WhatsApp Image 2026-10-31 at 01.04.00-2dfe9ae.jpeg` | `cr=t:10.37%,l:2.83%,w:94.34%,h:79.27%` |
| Kia Carens | `WhatsApp Image 2026-10-31 at 01.07.30.jpeg` | `cr=t:0%,l:9.94%,w:74.91%,h:100%` |
| Ertiga | `WhatsApp Image 2026-10-31 at 01.05.55.jpeg` | `cr=t:0%,l:12.54%,w:74.91%,h:100%` |
| Swift Dezire | `WhatsApp Image 2026-10-31 at 01.09.04.jpeg` | `cr=t:0%,l:12.59%,w:74.81%,h:100%` |
| Aura | `Aura-9414e1d.jpg` | `cr=t:0%,l:5.65%,w:88.7%,h:100%` |
| Tempo traveller | `WhatsApp Image 2026-10-31 at 01.11.51.jpeg` | `cr=t:0%,l:5.67%,w:88.67%,h:100%` |
| Urbania | `WhatsApp Image 2026-10-31 at 01.15.03.jpeg` | `cr=t:2.83%,l:6.12%,w:87.75%,h:94.34%` |

## Countdown background (`public/assets/images/backgrounds/`)

`countdown-1644775768-1023/1535/1920/large.jpg`, from `G/1644775768/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:<w>,m`. The page picks one by viewport width.


## Fonts (`public/assets/fonts/`)

These are self-hosted copies of the exact `woff2` files the live site loads from `https://img1.wsimg.com/gfonts/s/…`:

- Lora, roman and italic, variable weight 400–700, latin + latin-ext: body text
- Playfair Display, latin + latin-ext: display headings
- Kaushan Script, latin + latin-ext: only the "Tour Packages" label

All three are SIL Open Font License fonts. The live theme also lists Lato in its font stack, but no element uses it, so it was not downloaded.

## Airport and destination photos (Our Services section, December 2026)

These are free-licence photos from Wikimedia Commons, kept in `public/assets/images/airports/` and `public/assets/images/destinations/`. Each one was taken from a high-resolution source: the original, or Commons' 3840px rendition, at least 1706px wide after cropping. It was centre-cropped to 4:3, given a light contrast, colour and sharpening pass, and saved at 1600, 800 and 400 px wide (JPEG, quality 84 / 84 / 80). The browser picks the size the screen needs through `srcset`.

Credits are shown on the "Photo Credits" page (`/photo-credits`, linked in the footer bottom row), as CC BY and CC BY-SA require. If you replace a photo, update its `credit` in `TRAVEL` (`src/data/site.js`).

| Files | Source | Author | Licence |
|---|---|---|---|
| `airports/delhi-airport-1600.jpg` / `-800.jpg` / `-400.jpg` | [Sculpture of hasta mudras at Indira Gandhi International Airport.jpg](https://commons.wikimedia.org/wiki/File:Sculpture_of_hasta_mudras_at_Indira_Gandhi_International_Airport.jpg) | Bharatahs | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `airports/chandigarh-airport-1600.jpg` / `-800.jpg` / `-400.jpg` | [Terminal Building - Chandigarh International Airport - Mohali 2016-08-04 5870.JPG](https://commons.wikimedia.org/wiki/File:Terminal_Building_-_Chandigarh_International_Airport_-_Mohali_2016-08-04_5870.JPG) | Biswarup Ganguly | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| `airports/amritsar-airport-1600.jpg` / `-800.jpg` / `-400.jpg` | [Amritsar Airport 2024.jpg](https://commons.wikimedia.org/wiki/File:Amritsar_Airport_2024.jpg) | ほっきー | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| `airports/halwara-airport-1600.jpg` / `-800.jpg` / `-400.jpg` | [HALWARA AIRPORT.jpg](https://commons.wikimedia.org/wiki/File:HALWARA_AIRPORT.jpg) | IAMANKURMAHAJAN | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `destinations/kashmir-1600.jpg` / `-800.jpg` / `-400.jpg` | [Dal Lake Hazratbal Srinagar.jpg](https://commons.wikimedia.org/wiki/File:Dal_Lake_Hazratbal_Srinagar.jpg) | Suhail Skindar Sofi | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `destinations/manali-1600.jpg` / `-800.jpg` / `-400.jpg` | [Mountains, Manali, Himachal Pradesh.jpg](https://commons.wikimedia.org/wiki/File:Mountains,_Manali,_Himachal_Pradesh.jpg) | Shameer Thajudeen | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `destinations/chandigarh-1600.jpg` / `-800.jpg` / `-400.jpg` | [Open Hand monument, Chandigarh.jpg](https://commons.wikimedia.org/wiki/File:Open_Hand_monument,_Chandigarh.jpg) | Raakesh Blokhra | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| `destinations/rishikesh-1600.jpg` / `-800.jpg` / `-400.jpg` | [Lakshman Jhula Bridge - Hrishikesh - Uttarakhand 001.jpg](https://commons.wikimedia.org/wiki/File:Lakshman_Jhula_Bridge_-_Hrishikesh_-_Uttarakhand_001.jpg) | Snehrashmi | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `destinations/mussoorie-1600.jpg` / `-800.jpg` / `-400.jpg` | [Kempty Falls Mussoorie 2.jpg](https://commons.wikimedia.org/wiki/File:Kempty_Falls_Mussoorie_2.jpg) | Inder S Kharayat | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `destinations/shimla-1600.jpg` / `-800.jpg` / `-400.jpg` | [Christ Church, Shimla.jpg](https://commons.wikimedia.org/wiki/File:Christ_Church,_Shimla.jpg) | ShashankSharma2511 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| `destinations/dharamshala-1600.jpg` / `-800.jpg` / `-400.jpg` | [Triund Hill Top.jpg](https://commons.wikimedia.org/wiki/File:Triund_Hill_Top.jpg) | Tanvi.sharmaaa | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| `destinations/dalhousie-1600.jpg` / `-800.jpg` / `-400.jpg` | [Dalhousie Khajjiar.jpg](https://commons.wikimedia.org/wiki/File:Dalhousie_Khajjiar.jpg) | Kashyap Ankita | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `destinations/jaipur-1600.jpg` / `-800.jpg` / `-400.jpg` | [Hawa Mahal east facade (14-07-2022).jpg](https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg) | Chainwit. | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `destinations/amritsar-1600.jpg` / `-800.jpg` / `-400.jpg` | [Hamandir Sahib (Golden Temple).jpg](https://commons.wikimedia.org/wiki/File:Hamandir_Sahib_(Golden_Temple).jpg) | Oleg Yunakov | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |

Destination notes:
- The Dharamshala photo is Triund ridge above McLeod Ganj.
- The Dalhousie photo is Khajjiar meadow, about 22 km from Dalhousie.
- The Delhi photo is the Terminal 3 check-in hall with its hand-gesture (mudra) wall.
- The Amritsar Airport photo is the terminal front at night.

## Not downloaded (deliberately)

- The GoDaddy "Airo" freemium ad bar and the "Powered by GoDaddy Airo" logo. These are builder advertising, not site content (see `docs/AUDIT.md` §7).
- The Google Maps tiles. The live site's Maps JS widget is broken (`InvalidClientIdMapError`). The rebuild embeds a keyless Google Maps iframe for the same address.

## Holy place photos (Our Services section, December 2026)

These are free-licence photos from Wikimedia Commons, kept in `public/assets/images/holy-places/`. Each was downloaded at Commons' 3840px rendition (or the original when smaller), cropped to 4:3, and saved at 1600, 800 and 400 px wide (JPEG quality 82), with no other edits. The Ayodhya source is a 2121 × 3771 portrait, so its 4:3 crop (2121 × 1591) is slightly under 1600 px tall before resizing.

Commons has no freely licensed photo of the main Ram Mandir building in Ayodhya yet, so the Ayodhya card shows the lit gateway inside the Shri Ram Janmabhoomi Mandir complex. Replace it if you get a licensed photo of the temple itself.

The credits are listed on the "Photo Credits" page (`/photo-credits`). CC BY-SA requires a credit to be reachable from the site.

| Files | Source | Author | Licence |
|---|---|---|---|
| `holy-places/kedarnath-1600.jpg` / `-800.jpg` / `-400.jpg` | [Kedarnath Temple in Rainy season.jpg](https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_in_Rainy_season.jpg) | Shivam Kumar 766 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `holy-places/haridwar-1600.jpg` / `-800.jpg` / `-400.jpg` | [Har Ki Pauri, Haridwar.jpg](https://commons.wikimedia.org/wiki/File:Har_Ki_Pauri,_Haridwar.jpg) | Livefree2013 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `holy-places/vaishno-devi-1600.jpg` / `-800.jpg` / `-400.jpg` | [Vaisno dev bhawan.jpg](https://commons.wikimedia.org/wiki/File:Vaisno_dev_bhawan.jpg) | Devansh srivastav | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `holy-places/kashi-vishwanath-1600.jpg` / `-800.jpg` / `-400.jpg` | [Shri Kashi Vishwanath Temple 6.jpg](https://commons.wikimedia.org/wiki/File:Shri_Kashi_Vishwanath_Temple_6.jpg) | Gannu03 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `holy-places/ayodhya-ram-mandir-1600.jpg` / `-800.jpg` / `-400.jpg` | [Illuminated gateway inside Shri Ram Janmabhoomi Mandir complex, Ayodhya.png](https://commons.wikimedia.org/wiki/File:Illuminated_gateway_inside_Shri_Ram_Janmabhoomi_Mandir_complex,_Ayodhya.png) | Gamerzer | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `holy-places/badrinath-1600.jpg` / `-800.jpg` / `-400.jpg` | [Badrinath Temple.jpg](https://commons.wikimedia.org/wiki/File:Badrinath_Temple.jpg) | Harshit SR | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `holy-places/golden-temple-1600.jpg` / `-800.jpg` / `-400.jpg` | [Golden Temple, Amritsar 02.jpg](https://commons.wikimedia.org/wiki/File:Golden_Temple,_Amritsar_02.jpg) | Bernard Gagnon | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `holy-places/jagannath-puri-1600.jpg` / `-800.jpg` / `-400.jpg` | [Shri Jagannath temple.jpg](https://commons.wikimedia.org/wiki/File:Shri_Jagannath_temple.jpg) | Prachites | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `holy-places/somnath-1600.jpg` / `-800.jpg` / `-400.jpg` | [Somanath mandir (cropped).jpg](https://commons.wikimedia.org/wiki/File:Somanath_mandir_(cropped).jpg) | B. SurajPatro1997 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `holy-places/tirupati-balaji-1600.jpg` / `-800.jpg` / `-400.jpg` | [Sri Venkateswara Swamy Temple in Tirumala in Chittoor district,Andhra Pradesh.jpg](https://commons.wikimedia.org/wiki/File:Sri_Venkateswara_Swamy_Temple_in_Tirumala_in_Chittoor_district,Andhra_Pradesh.jpg) | Siddharth Verma 101 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |

## Licensing note

The `G/…` (Getty) images and the hero video were licensed through GoDaddy's builder for use on the GoDaddy-hosted site. Before serving this rebuild from another host, the owner should confirm that the licence allows use outside GoDaddy, or replace those files with images they own the rights to.
