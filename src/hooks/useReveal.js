import { useEffect } from 'react';

// Fades `.reveal` elements in as they scroll into view. Elements added later (tab
// switches, filters) are picked up by a MutationObserver, so nothing stays hidden.
export default function useReveal(key) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    document.documentElement.classList.add('js-reveal');

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const scan = (root) => root.querySelectorAll?.('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
    scan(document);
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => {
      if (n.nodeType !== 1) return;
      if (n.matches('.reveal:not(.is-visible)')) io.observe(n);
      scan(n);
    })));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [key]);
}
