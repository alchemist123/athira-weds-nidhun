// Shared SVG filters and gradients. "paper" lifts a layer like cut card,
// "relief" presses a light and a dark edge for embossed work.
export default function Textures() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="paper" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="-1" dy="-1" stdDeviation="0.6" floodColor="#fff6dc" floodOpacity="0.7" />
          <feDropShadow dx="2" dy="5" stdDeviation="3.5" floodColor="#2a0d05" floodOpacity="0.42" />
        </filter>
        <filter id="relief" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="-2.5" dy="-2.5" stdDeviation="1.4" floodColor="#fffaf0" floodOpacity="1" />
          <feDropShadow dx="3" dy="4" stdDeviation="2.4" floodColor="#8a5a2e" floodOpacity="0.55" />
        </filter>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8dc8c" />
          <stop offset="0.35" stopColor="#d2a853" />
          <stop offset="0.65" stopColor="#8a5414" />
          <stop offset="1" stopColor="#e6bd62" />
        </linearGradient>
        <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9dcf8" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.3" stopColor="#000" stopOpacity="0" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}
