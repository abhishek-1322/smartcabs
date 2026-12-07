import { useEffect, useState } from 'react';

// Hero text fades in once the page has mounted (live site: opacity 1.2s ease-in-out).
export default function useFadeIn(delay = 50) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return visible;
}
