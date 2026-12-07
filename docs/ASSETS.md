# Assets inventory

Every image, video and font below was downloaded from the live site's own CDN (`img1.wsimg.com` / `blobby.wsimg.com`), using the **same crop and resize parameters the live pages request**. Nothing was redrawn, re-cropped or substituted. Total size: about 14 MB, of which the hero video is 9 MB.

Base paths used for downloads:

- `B = https://img1.wsimg.com/isteam/ip/16a156f5-20fb-47e2-85b7-d45f39e08881`: images the owner uploaded
- `G = https://img1.wsimg.com/isteam/getty`: stock images licensed through the website builder (see the licensing note at the end)

## Brand (`public/assets/images/brand/`)

| File | Size | Source | Used for |
|---|---|---|---|
| `logo-original.png` | 1024×970 | `B/blob-225b96b.png` | og/twitter image |
| `logo-96x91.png`, `logo-192x182.png`, `logo-288x273.png` | 1×/2×/3× | `B/blob-225b96b.png/:/rs=w:96,h:91,cg:true,m/cr=w:96,h:91/qt=q:95` (and similar) | header logo, chat avatar |
| `icon-57.png` … `icon-512.png` | see file | `B/blob-225b96b.png/:/rs=w:N,h:N,m` | apple-touch icons, manifest |
| `favicon-original.jpeg`, `favicon-16/24/32/48/64.jpeg` | see file | `B/favicon/fdbbf09d-…/69903a54-….jpeg/:/rs=w:N,h:N,m` | favicons |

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

## Popup banner (`public/assets/images/popup/`)

`popup-logo-515x234.jpeg` (desktop), `-1024x465` (2×) and `-403x183` (mobile), plus `-original`. Source: `B/WhatsApp Image 2026-10-14 at 10.14.01-5325750.jpeg` with crop `cr=t:21.88%,l:0%,w:100%,h:47.99%`.

## Fonts (`public/assets/fonts/`)

These are self-hosted copies of the exact `woff2` files the live site loads from `https://img1.wsimg.com/gfonts/s/…`:

- Lora, roman and italic, variable weight 400–700, latin + latin-ext: body text
- Playfair Display, latin + latin-ext: display headings
- Kaushan Script, latin + latin-ext: only the "Tour Packages" label

All three are SIL Open Font License fonts. The live theme also lists Lato in its font stack, but no element uses it, so it was not downloaded.

## Not downloaded (deliberately)

- The GoDaddy "Airo" freemium ad bar and the "Powered by GoDaddy Airo" logo. These are builder advertising, not site content (see `docs/AUDIT.md` §7).
- The Google Maps tiles. The live site's Maps JS widget is broken (`InvalidClientIdMapError`). The rebuild embeds a keyless Google Maps iframe for the same address.

## Licensing note

The `G/…` (Getty) images and the hero video were licensed through GoDaddy's builder for use on the GoDaddy-hosted site. Before serving this rebuild from another host, the owner should confirm that the licence allows use outside GoDaddy, or replace those files with images they own the rights to.
