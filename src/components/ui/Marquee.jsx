import { useLayoutEffect, useRef, useState } from 'react';
import './marquee.css';

// Re-implementation of the live MarqueeScript: the text is repeated enough times to fill
// twice the viewport, then translated by -50% in a loop. Duration scales with width
// (0.011s per px, as on the live site). Hovering pauses the animation.
export default function Marquee({ text }) {
  const measureRef = useRef(null);
  const [copies, setCopies] = useState(6);
  const [duration, setDuration] = useState(60);

  useLayoutEffect(() => {
    const update = () => {
      const w = measureRef.current?.offsetWidth || 1;
      let n = Math.max(6, Math.ceil((window.innerWidth * 2) / w));
      if (n % 2) n += 1;
      setCopies(n);
      setDuration((w * n * 0.011));
    };
    update();
    document.fonts?.ready.then(update);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [text]);

  return (
    <div className="marquee" role="marquee" aria-label={text}>
      <div className="marquee__wrapper">
        <div className="marquee__banner" style={{ animationDuration: `${duration}s` }} aria-hidden="true">
          {Array.from({ length: copies }, (_, i) => (
            <div key={i} className="marquee__item" ref={i === 0 ? measureRef : undefined}>
              <p className="marquee__text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
