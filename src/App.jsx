import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Faq from './pages/Faq.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import PhotoCredits from './pages/PhotoCredits.jsx';
import NotFound from './pages/NotFound.jsx';

// Scroll to top on page change, or to the section in the hash (e.g. "/#fleet").
// FAQ uses "#/category" hashes for its own views, so those are left alone.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash && !hash.startsWith('#/')) {
      // Scroll to the section's settled position: ignore the fade-in offset (.reveal translateY)
      // and leave room for the sticky header (html scroll-padding-top).
      const t = setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return;
        const shift = new DOMMatrixReadOnly(getComputedStyle(el).transform === 'none' ? undefined : getComputedStyle(el).transform).m42;
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - shift - pad, behavior: 'smooth' });
      }, 60);
      return () => clearTimeout(t);
    }
    if (!hash) window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/photo-credits" element={<PhotoCredits />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
