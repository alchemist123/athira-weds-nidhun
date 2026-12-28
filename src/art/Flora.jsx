const ring = (n) => Array.from({ length: n }, (_, i) => (360 / n) * i);

export function Marigold({ x = 0, y = 0, r = 12, tone = '#f29a0c' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 12})`}>
      {ring(12).map((a) => (
        <circle key={a} cx="0" cy="-8" r="4.6" fill={tone} transform={`rotate(${a})`} />
      ))}
      {ring(8).map((a) => (
        <circle key={a} cx="0" cy="-4" r="3.8" fill="#ffbe1a" transform={`rotate(${a + 20})`} />
      ))}
      <circle r="3.4" fill="#e07b00" />
    </g>
  );
}

// Hanging strings of jasmine (mulla) that end in a marigold.
// Drawn 1600 units wide and cropped from the centre, so they keep their size on every screen.
const DROPS = [4, 5, 7, 9, 7, 5];

export function Garlands({ className = '', tone = '#f29a0c' }) {
  return (
    <svg className={`garlands ${className}`} viewBox="0 0 1600 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {Array.from({ length: 54 }, (_, i) => {
        const x = 15 + i * 30;
        const beads = DROPS[i % DROPS.length];
        return (
          <g key={i} className="sway" style={{ animationDelay: `${-i * 0.4}s`, transformOrigin: `${x}px 0` }}>
            {Array.from({ length: beads }, (_, b) => (
              <ellipse key={b} cx={x + (b % 2 ? 1.6 : -1.6)} cy={4 + b * 8} rx="3.4" ry="4.4" fill={b % 4 === 3 ? '#4f8a3c' : '#fffaec'} stroke="#d8c48a" strokeWidth="0.7" />
            ))}
            <Marigold x={x} y={beads * 8 + 9} r={8} tone={tone} />
          </g>
        );
      })}
    </svg>
  );
}

export function BananaLeaf({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 160 320" aria-hidden="true">
      <path d="M78 318 C 10 250 4 120 82 4 C 156 108 150 250 78 318 Z" fill="#1f6b41" />
      <path d="M78 318 C 76 220 78 110 82 4" stroke="#b9d27a" strokeWidth="3" fill="none" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M79 ${60 + i * 22} q 30 -8 ${50 - Math.abs(i - 5) * 3} -34 M79 ${60 + i * 22} q -30 -8 ${-50 + Math.abs(i - 5) * 3} -34`} stroke="#4f9461" strokeWidth="1.4" fill="none" />
      ))}
    </svg>
  );
}
