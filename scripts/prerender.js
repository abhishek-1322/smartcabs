// Runs after `vite build`. Writes one HTML file per route in src/data/seo.js,
// each with that page's <title>, description, canonical and social tags, so
// static hosts (Vercel, with cleanUrls in vercel.json) serve the right tags to
// crawlers and link previews without running JavaScript:
//   /        → dist/index.html      /about → dist/about.html   …
//   unknown  → dist/404.html (served with status 404)
// React still renders every page in the browser; only the <head> differs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGE_META } from '../src/data/seo.js';
import { renderSeoHtml } from '../server/seo-html.js';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const outputs = Object.keys(PAGE_META).map((route) => {
  if (route === 'notFound') return ['404.html', PAGE_META.notFound];
  if (route === '/') return ['index.html', PAGE_META[route]];
  return [`${route.replace(/^\/+|\/+$/g, '')}.html`, PAGE_META[route]];
});

for (const [file, meta] of outputs) {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, renderSeoHtml(template, meta));
  console.log(`[prerender] dist/${file}  ←  ${meta.title}`);
}
