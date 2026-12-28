import { useEffect, useRef } from 'react';
import Gopuram from '../art/Gopuram.jsx';
import { Garlands } from '../art/Flora.jsx';
import { Cloud, Tree } from '../art/Ornaments.jsx';
import { couple, wedding } from '../wedding.js';

// Each letter is its own span so the names can arrive one letter at a time.
function Letters({ text, from }) {
  return (
    <span className="name" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} style={{ '--i': from + i }}>{ch}</span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);

  // The temple rises as the guest scrolls.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    let shown = 0;
    const tick = () => {
      const el = ref.current;
      const range = el.offsetHeight - window.innerHeight;
      const target = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range));
      shown += (target - shown) * 0.12;
      const settled = Math.abs(target - shown) < 0.001;
      if (settled) shown = target;
      el.style.setProperty('--p', shown.toFixed(4));
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className="hero" ref={ref}>
      <div className="hero-stage grain">
        <Cloud className="hero-cloud c1" />
        <Cloud className="hero-cloud c2" />
        <Cloud className="hero-cloud c3" />
        <Cloud className="hero-cloud c4" />
        <Garlands className="hero-garlands" />
        <h1 className="hero-names" aria-label={`${couple.bride} weds ${couple.groom}`}>
          <Letters text={couple.bride} from={0} />
          <small aria-hidden="true">weds</small>
          <Letters text={couple.groom} from={couple.bride.length + 4} />
        </h1>
        <p className="hero-date">{wedding.dateText}</p>
        <div className="tower">
          <Gopuram />
        </div>
        <Tree className="tree left" />
        <Tree className="tree right" />
      </div>
    </header>
  );
}
