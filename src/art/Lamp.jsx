// Nilavilakku, the Kerala brass lamp.
export default function Lamp({ className = '' }) {
  return (
    <svg className={`lamp ${className}`} viewBox="0 0 120 260" aria-hidden="true">
      <g fill="#d9a62e" stroke="#8a5a0c" strokeWidth="1.5" filter="url(#paper)">
        <path d="M22 254 h76 l-6 -14 c-14 -4 -22 -12 -24 -20 h-16 c-2 8 -10 16 -24 20 Z" />
        <path d="M52 220 h16 l-3 -38 c8 -6 8 -16 0 -22 l-2 -44 h-6 l-2 44 c-8 6 -8 16 0 22 Z" />
        <path d="M14 100 h92 c-4 16 -24 22 -46 22 s-42 -6 -46 -22 Z" />
        <ellipse cx="60" cy="100" rx="46" ry="7" fill="#f2c95a" />
        <path d="M55 96 h10 l-2 -26 c10 -6 6 -20 -3 -30 c-9 10 -13 24 -3 30 Z" />
      </g>
      {[20, 40, 80, 100].map((x, i) => (
        <g key={x} className="flame" style={{ animationDelay: `${-i * 0.27}s`, transformOrigin: `${x}px 98px` }}>
          <path d={`M${x} 76 c 9 11 8 22 0 22 s -9 -11 0 -22 Z`} fill="#ffb21f" />
          <path d={`M${x} 86 c 4 6 4 11 0 11 s -4 -5 0 -11 Z`} fill="#fff4c2" />
        </g>
      ))}
    </svg>
  );
}
