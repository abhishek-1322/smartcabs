import { useEffect, useState } from 'react';

const split = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
};

// Mirrors the live CountdownScript: once the end date passes the "complete" state is shown
// (3s after reaching zero while the page is open, immediately if it already passed).
export default function useCountdown(endDate) {
  const [now, setNow] = useState(() => Date.now());
  const [complete, setComplete] = useState(() => Date.now() >= endDate);

  useEffect(() => {
    if (complete) return undefined;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= endDate) {
        clearInterval(id);
        setTimeout(() => setComplete(true), 3000);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [complete, endDate]);

  return { complete, remaining: split(endDate - now) };
}
