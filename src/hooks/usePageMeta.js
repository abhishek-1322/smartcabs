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
// (The production server also injects them into the initial HTML for crawlers.)
export default function usePageMeta(key) {
  useEffect(() => {
    const meta = PAGE_META[key] || PAGE_META.notFound;
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', meta.canonical);
    setMeta('meta[property="og:url"]', 'content', meta.canonical);
    if (meta.ogDescription) setMeta('meta[property="og:description"]', 'content', meta.ogDescription);
  }, [key]);
}
