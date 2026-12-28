const range = (n) => Array.from({ length: n }, (_, i) => i);

export function Cloud({ className = '', fill = 'url(#cloud)' }) {
  const puffs = [[60, 88, 38], [108, 66, 52], [172, 54, 46], [222, 76, 40], [262, 94, 26], [150, 90, 48], [30, 102, 22]];
  return (
    <svg className={className} viewBox="0 0 300 140" aria-hidden="true">
      <g fill={fill} filter="url(#paper)">
        {puffs.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
        <rect x="30" y="90" width="234" height="34" rx="17" />
      </g>
    </svg>
  );
}

// Clumps of small bright leaves.
export function Tree({ className = '' }) {
  const clumps = [[70, 90], [150, 60], [225, 105], [110, 150], [190, 170], [60, 210], [140, 235], [235, 225], [90, 290], [180, 300], [40, 140], [265, 165]];
  const tones = ['#2d5016', '#4f7014', '#7ea81f', '#a9c92c'];
  return (
    <svg className={className} viewBox="0 0 300 360" aria-hidden="true">
      <path d="M140 360 C 138 280 130 220 100 160 M142 300 C 160 240 180 200 215 140 M138 250 C 120 190 130 120 150 80" stroke="#4a2c14" strokeWidth="12" fill="none" strokeLinecap="round" />
      {clumps.map(([x, y], c) => (
        <g key={c} filter="url(#paper)">
          {range(26).map((i) => {
            const a = i * 2.4;
            const d = 8 + (i % 7) * 6.5;
            return <ellipse key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.8} rx="12" ry="6" fill={tones[(i + c) % (i > 18 ? 4 : 3)]} transform={`rotate(${(a * 57) % 180} ${x + Math.cos(a) * d} ${y + Math.sin(a) * d * 0.8})`} />;
          })}
        </g>
      ))}
    </svg>
  );
}

export function LotusShape({ x = 0, y = 0, s = 1, tones = ['#c9546a', '#e88a98', '#f6c3c0', '#f9e2a8'] }) {
  const petal = 'M0 0 C -30 -28 -20 -74 0 -96 C 20 -74 30 -28 0 0 Z';
  const rows = [[-82, -54, 54, 82], [-64, -30, 30, 64], [-38, 38], [0]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rows.map((angles, r) => (
        <g key={r} filter="url(#paper)">
          {angles.map((a) => (
            <g key={a} transform={`rotate(${a}) scale(${1 - r * 0.07})`}>
              <path d={petal} fill={tones[r]} />
              <path d="M0 -8 V-78" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

export function Lotus({ className = '', tones }) {
  return (
    <svg className={className} viewBox="-105 -105 210 115" aria-hidden="true">
      <LotusShape tones={tones} />
    </svg>
  );
}

// Gold floral scroll for the maroon panels.
export function Flourish({ className = '' }) {
  const leaf = 'M0 0 C 14 -20 36 -18 46 -4 C 30 0 16 10 0 0 Z';
  const leaves = [[30, 262, -20], [48, 225, -150], [58, 196, -25], [88, 158, -130], [96, 128, -10], [132, 100, -105], [150, 78, 12], [62, 246, 25], [104, 172, 30], [180, 58, -70]];
  return (
    <svg className={className} viewBox="0 0 240 300" aria-hidden="true">
      <g filter="url(#paper)">
        <path d="M10 296 C 20 210 70 190 90 140 C 106 98 150 70 214 56 M52 214 C 20 190 14 150 40 134 C 64 122 76 152 56 160 M128 92 C 112 56 130 24 158 28 C 182 34 176 62 158 58" fill="none" stroke="url(#gold)" strokeWidth="4" strokeLinecap="round" />
        {leaves.map(([x, y, a]) => (
          <path key={`${x}-${y}`} d={leaf} transform={`translate(${x} ${y}) rotate(${a})`} fill="url(#gold)" />
        ))}
        <LotusShape x={214} y={66} s={0.5} tones={['#8a5414', '#b78635', '#d2a853', '#f8dc8c']} />
        <LotusShape x={96} y={236} s={0.38} tones={['#8a5414', '#b78635', '#d2a853', '#f8dc8c']} />
      </g>
    </svg>
  );
}

// Strings of gold beads ending in temple bells.
export function Bells({ className = '' }) {
  const drops = [150, 205, 120, 90];
  return (
    <svg className={className} viewBox="0 0 120 250" aria-hidden="true">
      {drops.map((len, i) => (
        <g key={i} className="sway" style={{ transformOrigin: `${16 + i * 28}px 0`, animationDelay: `${-i * 0.7}s` }} fill="url(#gold)">
          {range(Math.floor(len / 13)).map((b) => (
            <circle key={b} cx={16 + i * 28} cy={6 + b * 13} r={b % 3 === 2 ? 5.5 : 3.5} />
          ))}
          <path transform={`translate(${16 + i * 28} ${len})`} d="M-4 0 h8 c1 14 5 20 11 25 h-30 c6 -5 10 -11 11 -25 Z M-4 28 a4 4 0 0 0 8 0 Z" />
        </g>
      ))}
    </svg>
  );
}

// Top of a many-lobed arch. Sits directly above a panel of the same width.
export const ARCH =
  'M0 220 V180 C 0 150 28 134 62 140 C 58 104 100 82 142 94 C 146 56 196 38 234 56 C 248 34 280 30 300 4 C 320 30 352 34 366 56 C 404 38 454 56 458 94 C 500 82 542 104 538 140 C 572 134 600 150 600 180 V220';

export function ArchTop({ fill = '#f0d1a8', stroke = '#a9752a', inner = '#54111b', className = '' }) {
  return (
    <svg className={`arch-top ${className}`} viewBox="0 0 600 220" aria-hidden="true">
      <path d={ARCH} fill={fill} />
      <path d={ARCH} fill="none" stroke={stroke} strokeWidth="14" vectorEffect="non-scaling-stroke" />
      <path d={ARCH} fill="none" stroke={inner} strokeWidth="4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// The painted stone crown above the invitation: layered arches in temple colours.
export function CarvedCrown({ className = '' }) {
  const bands = [
    ['#2b6f9e', 62], ['#e0a63a', 46], ['#e8798c', 38], ['#3aa89a', 26], ['#f3e3c3', 12], ['#a9752a', 5],
  ];
  return (
    <svg className={`crown ${className}`} viewBox="0 0 600 300" aria-hidden="true">
      <g transform="translate(0 80)">
        <path d={ARCH} fill="#f7e8d2" />
        {bands.map(([c, w]) => (
          <path key={c} d={ARCH} fill="none" stroke={c} strokeWidth={w} filter="url(#paper)" />
        ))}
        <path d={ARCH} fill="none" stroke="#f3e3c3" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" transform="translate(0 -22)" />
      </g>
      <g filter="url(#paper)">
        {range(11).map((i) => {
          const a = -100 + i * 20;
          return <ellipse key={i} cx="300" cy="30" rx="11" ry="30" fill={['#2b6f9e', '#e8798c', '#3aa89a'][i % 3]} stroke="#e0a63a" strokeWidth="3" transform={`rotate(${a} 300 66)`} />;
        })}
        <circle cx="300" cy="68" r="34" fill="url(#gold)" />
        <circle cx="300" cy="68" r="21" fill="#c8564a" />
        <circle cx="300" cy="68" r="9" fill="#f8dc8c" />
      </g>
      {[70, 530].map((x) => (
        <g key={x} filter="url(#paper)">
          <LotusShape x={x} y={150} s={0.6} />
        </g>
      ))}
    </svg>
  );
}
