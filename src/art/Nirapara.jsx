// Nirapara: the brimming paddy measure with a coconut blossom, set out to welcome a Kerala wedding.
const range = (n) => Array.from({ length: n }, (_, i) => i);

// Sprays of the coconut blossom (pookula): angle from upright, and length.
const SPRAYS = [
  [-58, 128], [-44, 165], [-31, 196], [-19, 178], [-8, 222], [3, 205],
  [14, 228], [26, 184], [37, 190], [49, 150], [62, 122],
];

// Paddy grains heaped above the rim, scattered without randomness so every render matches.
const GRAINS = range(150).map((i) => {
  const u = ((i * 61) % 149) / 149;
  const v = ((i * 37) % 151) / 151;
  const x = 90 + u * 120;
  const dome = Math.sin(u * Math.PI);
  return { x, y: 236 - v * 38 * dome, a: ((i * 53) % 180) - 90, tone: ['#f6d77a', '#e0ae3e', '#c98f26', '#fbe7a6'][i % 4] };
});

function Spray({ angle, length, i }) {
  const bend = angle * 0.45;
  const buds = Math.floor(length / 9);
  return (
    <g transform={`translate(150 222) rotate(${angle})`}>
      <g className="np-spray" style={{ animationDelay: `${-i * 0.45}s` }}>
        <path d={`M0 0 Q ${-bend * 0.3} ${-length * 0.55} ${bend} ${-length}`} stroke="#c7a53a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        {range(buds).map((k) => {
          const t = 0.24 + (k / buds) * 0.76;
          const x = 2 * (1 - t) * t * (-bend * 0.3) + t * t * bend;
          const y = 2 * (1 - t) * t * (-length * 0.55) + t * t * -length;
          return (
            <g key={k} transform={`translate(${x} ${y})`}>
              <ellipse cx="-5" cy="0" rx="3" ry="6.4" transform="rotate(-38 -5 0)" fill="#fff1b8" />
              <ellipse cx="5" cy="-4" rx="3" ry="6.4" transform="rotate(38 5 -4)" fill="#f3cf5c" />
            </g>
          );
        })}
        <ellipse cx={bend} cy={-length - 5} rx="3.6" ry="8" fill="#fff6cf" />
      </g>
    </g>
  );
}

// A string of jasmine buds with red blooms, following a quadratic curve.
function Mala({ from, via, to }) {
  return range(27).map((i) => {
    const t = i / 26;
    const at = (k) => (1 - t) ** 2 * from[k] + 2 * (1 - t) * t * via[k] + t * t * to[k];
    const red = i % 6 === 3;
    return (
      <circle key={i} cx={at(0)} cy={at(1)} r={red ? 6.4 : 5} fill={red ? '#c22f3b' : '#fffaec'} stroke={red ? '#8c1822' : '#d5c08a'} strokeWidth="0.8" />
    );
  });
}

export default function Nirapara({ className = '' }) {
  return (
    <svg className={`nirapara ${className}`} viewBox="0 0 300 360" role="img" aria-label="Nirapara, a brass measure heaped with paddy and crowned with a coconut blossom">
      <defs>
        <linearGradient id="np-brass" x1="0" x2="1">
          <stop offset="0" stopColor="#6e4208" />
          <stop offset="0.22" stopColor="#c58c22" />
          <stop offset="0.4" stopColor="#ffe9a3" />
          <stop offset="0.62" stopColor="#d59d2b" />
          <stop offset="1" stopColor="#714306" />
        </linearGradient>
        <linearGradient id="np-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a3a22" />
          <stop offset="1" stopColor="#47140e" />
        </linearGradient>
      </defs>

      <g filter="url(#paper)">
        {SPRAYS.map(([angle, length], i) => (
          <Spray key={angle} angle={angle} length={length * 0.82} i={i} />
        ))}
      </g>

      <g filter="url(#paper)">
        {/* low wooden stool */}
        <path d="M58 336 h26 l-6 20 h-22 Z M216 336 h26 l2 20 h-22 Z" fill="#47140e" />
        <path d="M38 322 H262 L254 336 H46 Z" fill="url(#np-wood)" />
        <rect x="38" y="316" width="224" height="8" rx="3" fill="#a14a2a" />

        {/* the measure */}
        <path d="M86 234 C 92 262 102 286 108 298 C 100 304 96 310 94 318 H206 C 204 310 200 304 192 298 C 198 286 208 262 214 234 Z" fill="url(#np-brass)" />
        <path d="M95 256 C 130 266 170 266 205 256 M104 281 C 135 289 165 289 196 281" stroke="#7a4a08" strokeWidth="3" fill="none" />
        <path d="M97 262 C 132 272 168 272 203 262" stroke="#ffe9a3" strokeWidth="1.4" fill="none" />
        {range(9).map((i) => (
          <path key={i} d={`M${110 + i * 10} 271 l4 4 l-4 4 l-4 -4 Z`} fill="#fff0b8" />
        ))}

        {/* heaped paddy and rim */}
        <path d="M86 236 Q 150 170 214 236 Z" fill="#d39c30" />
        {GRAINS.map((g, i) => (
          <ellipse key={i} cx={g.x} cy={g.y} rx="1.9" ry="4.6" fill={g.tone} transform={`rotate(${g.a} ${g.x} ${g.y})`} />
        ))}
        <rect x="80" y="230" width="140" height="11" rx="5.5" fill="url(#np-brass)" />

        {/* coconuts at the foot */}
        {[[64, 298, -8], [236, 298, 8]].map(([x, y, a]) => (
          <g key={x} transform={`rotate(${a} ${x} ${y})`}>
            <ellipse cx={x} cy={y} rx="21" ry="20" fill="#8a5a2b" />
            <path d={`M${x - 14} ${y - 6} q 14 -10 28 0 M${x - 17} ${y + 4} q 17 -8 34 0`} stroke="#c08a4c" strokeWidth="1.6" fill="none" />
            <path d={`M${x} ${y - 19} q -3 -10 3 -15 q 1 9 -3 15`} fill="#c7a53a" />
          </g>
        ))}

        <Mala from={[84, 238]} via={[150, 338]} to={[216, 238]} />
      </g>

      {[[112, 196], [186, 204], [150, 150]].map(([x, y], i) => (
        <path key={x} className="np-glint" style={{ animationDelay: `${i * 1.1}s` }} d={`M${x} ${y - 8} L${x + 2} ${y - 2} L${x + 8} ${y} L${x + 2} ${y + 2} L${x} ${y + 8} L${x - 2} ${y + 2} L${x - 8} ${y} L${x - 2} ${y - 2} Z`} fill="#fffbe6" />
      ))}
    </svg>
  );
}
