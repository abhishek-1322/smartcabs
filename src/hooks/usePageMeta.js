import { useEffect } from 'react';
import { PAGE_META } from '../data/seo.js';

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (value == null) { el?.remove(); return; }
  if (!el) {
    const [, tag, key, name] = selector.match(/^(\w+)\[(\w+)="([^"]+)"\]$/);
    el = document.createElement(tag);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Keeps <title>, description, canonical and og tags in sync on client-side navigation.
// (The initial HTML already has them: server/seo-html.js via Express or scripts/prerender.js.)
export default function usePageMeta(key) {
  useEffect(() => {
    const meta = PAGE_META[key] || PAGE_META.notFound;
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', meta.canonical);
    setMeta('meta[property="og:url"]', 'content', meta.canonical);
    setMeta('meta[name="robots"]', 'content', meta.noindex ? 'noindex' : null);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    const social = meta.ogDescription || meta.description;
    setMeta('meta[property="og:description"]', 'content', social);
    setMeta('meta[name="twitter:description"]', 'content', social);
  }, [key]);
}
