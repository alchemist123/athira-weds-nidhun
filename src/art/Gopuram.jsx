// A tiered temple tower, built tier by tier. Original artwork in code.
export const PAINTED = {
  wall: '#2b6f9e', ledge: '#f3e3c3', trim: '#e0a63a', roof: '#c8564a', line: '#7a2c24',
  accents: ['#e8798c', '#3aa89a', '#f0b33f', '#4f8fd0', '#d9604a', '#8fbf6a'],
  skin: ['#f2c14e', '#f6d7b0', '#7fc4e8', '#f4a1b0'], dark: '#173a55',
};
export const PASTEL = {
  wall: '#4f8f8c', ledge: '#f4e4c4', trim: '#e2b56a', roof: '#d98a5c', line: '#9a5a3a',
  accents: ['#e99a85', '#6fb3a8', '#eec16b', '#8fb8cf', '#d9785f', '#a9bd7c'],
  skin: ['#f6e2bd', '#eec16b', '#f2c4a8'], dark: '#2d4f55',
};
export const GILDED = {
  wall: '#b47a2e', ledge: '#f6d796', trim: '#fbe3a4', roof: '#a9752a', line: '#5d3208',
  accents: ['#e2b45c', '#c98f37', '#eccb80', '#b78635'],
  skin: ['#fbe3a4', '#e6bd62'], dark: '#5d2f0a',
};

const pick = (list, i) => list[((i % list.length) + list.length) % list.length];

function Kalasha({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="url(#gold)" stroke="#7a4a0c" strokeWidth="1">
      <path d="M-11 0 h22 l-5 -8 h-12 Z" />
      <ellipse cy="-17" rx="13" ry="11" />
      <ellipse cy="-31" rx="8" ry="4" />
      <ellipse cy="-39" rx="5" ry="6" />
      <path d="M-2 -44 L0 -58 L2 -44 Z" />
    </g>
  );
}

function Figure({ x, y, h, c, body }) {
  const r = h * 0.16;
  return (
    <g>
      <path d={`M${x - r * 1.5} ${y} Q ${x - r * 0.5} ${y - h * 0.3} ${x - r} ${y - h * 0.62} H${x + r} Q ${x + r * 0.5} ${y - h * 0.3} ${x + r * 1.5} ${y} Z`} fill={body} />
      <circle cx={x} cy={y - h * 0.74} r={r} fill={c} />
      <path d={`M${x - r} ${y - h * 0.84} L${x} ${y - h} L${x + r} ${y - h * 0.84} Z`} fill="url(#gold)" />
    </g>
  );
}

// Horseshoe shaped shrine arch that sits on the ledges.
function Shrine({ x, y, w, c, p }) {
  const h = w * 1.05;
  return (
    <g>
      <path d={`M${x - w / 2} ${y} C ${x - w * 0.85} ${y - h} ${x + w * 0.85} ${y - h} ${x + w / 2} ${y} Z`} fill={c} stroke={p.trim} strokeWidth="2" />
      <path d={`M${x - w * 0.24} ${y} C ${x - w * 0.4} ${y - h * 0.55} ${x + w * 0.4} ${y - h * 0.55} ${x + w * 0.24} ${y} Z`} fill={p.dark} />
      <circle cx={x} cy={y - h * 0.82} r={w * 0.09} fill="url(#gold)" />
    </g>
  );
}

function Tier({ cx, y, w, h, i, p }) {
  const bays = Math.max(3, Math.round(w / (h * 0.62)));
  const bw = w / bays;
  const left = cx - w / 2;
  const mid = (bays - 1) / 2;
  return (
    <g filter="url(#paper)">
      <rect x={left} y={y - h} width={w} height={h} fill={p.wall} />
      {Array.from({ length: bays }, (_, b) => {
        const x = left + bw * (b + 0.5);
        const centre = Math.abs(b - mid) < 0.6;
        return (
          <g key={b}>
            <rect x={x - bw * 0.34} y={y - h * 0.82} width={bw * 0.68} height={h * 0.82} rx={bw * 0.3} fill={centre ? p.dark : pick(p.accents, b + i)} />
            {!centre && <Figure x={x} y={y - h * 0.04} h={h * 0.68} c={pick(p.skin, b + i)} body={pick(p.accents, b + i + 2)} />}
            <rect x={x - bw / 2} y={y - h * 0.9} width={bw * 0.14} height={h * 0.9} fill={p.ledge} />
          </g>
        );
      })}
      <rect x={left - 6} y={y - h * 1.02} width={w + 12} height={h * 0.16} rx="3" fill={p.ledge} />
      <path d={`M${left - 10} ${y - h * 1.02} H${left + w + 10}`} stroke={p.trim} strokeWidth="5" strokeDasharray="7 3" />
      <rect x={left} y={y - h} width={w} height={h} fill="url(#shade)" />
      {Array.from({ length: bays }, (_, b) => (
        <Shrine key={b} x={left + bw * (b + 0.5)} y={y - h * 1.02} w={bw * (Math.abs(b - mid) < 0.6 ? 0.82 : 0.56)} c={pick(p.accents, b * 2 + i + 1)} p={p} />
      ))}
    </g>
  );
}

export default function Gopuram({ tiers = 7, palette = PAINTED, className = '' }) {
  const p = palette;
  let y = 900;
  const levels = Array.from({ length: tiers }, (_, i) => {
    const h = 104 - i * (50 / tiers);
    const level = { y, h, w: 560 - i * (300 / tiers), i };
    y -= h + 12;
    return level;
  });
  const top = y + 6;
  const rw = 560 - tiers * (300 / tiers) - 10;
  return (
    <svg className={className} viewBox={`0 ${top - 190} 640 ${900 - top + 190}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {/* top first, so each level's shrines sit in front of the level above */}
      {[...levels].reverse().map((l) => (
        <Tier key={l.i} cx={320} {...l} p={p} />
      ))}
      {/* barrel roof */}
      <g filter="url(#paper)">
        <path d={`M${320 - rw / 2} ${top} C ${320 - rw / 2 - 40} ${top - 100} ${320 - rw / 3} ${top - 108} 320 ${top - 108} C ${320 + rw / 3} ${top - 108} ${320 + rw / 2 + 40} ${top - 100} ${320 + rw / 2} ${top} Z`} fill={p.roof} />
        {Array.from({ length: 11 }, (_, k) => {
          const x = 320 - rw / 2 + (rw / 11) * (k + 0.5);
          return <path key={k} d={`M${x} ${top} Q ${x + (x - 320) * 0.12} ${top - 55} ${x} ${top - 102}`} stroke={k % 2 ? p.ledge : p.line} strokeWidth="4" fill="none" />;
        })}
        <path d={`M${320 - rw / 2 - 6} ${top - 6} H${320 + rw / 2 + 6}`} stroke={p.trim} strokeWidth="14" strokeLinecap="round" />
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${320 + (side * rw) / 2} ${top - 40}) scale(${side} 1)`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <ellipse key={k} cx="14" cy="-20" rx="9" ry="30" fill={pick(p.accents, k)} stroke={p.trim} strokeWidth="2" transform={`rotate(${-20 + k * 34})`} />
            ))}
            <circle r="24" fill={p.trim} />
            <circle r="13" fill={p.roof} />
          </g>
        ))}
        <Shrine x={320} y={top - 8} w={rw * 0.3} c={p.accents[1]} p={p} />
      </g>
      {Array.from({ length: 7 }, (_, k) => (
        <Kalasha key={k} x={320 + (k - 3) * (rw / 8.5)} y={top - 104 + Math.abs(k - 3) * 2} s={k === 3 ? 1.25 : 0.95} />
      ))}
    </svg>
  );
}
