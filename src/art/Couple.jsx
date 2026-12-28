// Illustration of Nidhun and Athira, drawn from their photos.
const SKIN = { him: '#9c6344', himShade: '#7f4c33', her: '#c68b66', herShade: '#ab7150' };
const HAIR = '#17100f';
const GOLD = '#e7b64a';
const SAREE = '#44195c';
const ZARI = '#c58a4e';
const BLOUSE = '#83204f';

const stops = (colors) => colors.map((c, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />);

function Cloth() {
  return (
    <defs>
      <radialGradient id="skin-him" cx="0.42" cy="0.35" r="0.75">{stops(['#b77d5a', '#9c6344', '#76452c'])}</radialGradient>
      <radialGradient id="skin-her" cx="0.42" cy="0.35" r="0.75">{stops(['#e0aa84', '#c68b66', '#a1684a'])}</radialGradient>
      <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">{stops(['#3b2a27', '#17100f', '#0b0706'])}</linearGradient>
      <linearGradient id="zari" x1="0" y1="0" x2="1" y2="0.4">{stops(['#8d5a2c', '#e9bd7d', '#b47a45', '#f6d6a0', '#9a6432'])}</linearGradient>
      <linearGradient id="silk" x1="0" y1="0" x2="1" y2="0">{stops(['#2a0f3a', '#4d1d68', '#6a2e88', '#44195c', '#2a0f3a'])}</linearGradient>
      <linearGradient id="kurta" x1="0" y1="0" x2="1" y2="0">{stops(['#dcc48f', '#f6e6c2', '#fbefd2', '#d8bf8a'])}</linearGradient>
      <linearGradient id="mundu" x1="0" y1="0" x2="1" y2="0">{stops(['#e6d9b8', '#fffaec', '#f4e9ca', '#ddceaa'])}</linearGradient>
      <pattern id="weave" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="none" stroke="#c4a566" strokeWidth="0.7" />
        <circle cx="6" cy="6" r="1.1" fill="#fff8e2" />
      </pattern>
      <pattern id="butta" width="18" height="22" patternUnits="userSpaceOnUse">
        <path d="M5 3 q 3 3 0 7 q -3 -4 0 -7 M5 10 v3 M2 8 l3 3 l3 -3" fill="#d9a85a" stroke="#d9a85a" strokeWidth="0.8" />
        <circle cx="14" cy="17" r="1.3" fill="#d9a85a" />
      </pattern>
      <pattern id="brocade" width="8" height="8" patternUnits="userSpaceOnUse">
        <path d="M4 1 L7 4 L4 7 L1 4 Z" fill="#7a4a1f" fillOpacity="0.45" />
        <circle cx="0" cy="0" r="1" fill="#ffe8b8" />
      </pattern>
    </defs>
  );
}

const range = (n) => Array.from({ length: n }, (_, i) => i);
const line = (d, color, width, extra) => <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" {...extra} />;

function Eye({ x, y }) {
  return (
    <g className="av-eye">
      <path d={`M${x - 8} ${y} Q ${x} ${y - 6} ${x + 8} ${y} Q ${x} ${y + 4} ${x - 8} ${y} Z`} fill="#fdf7ee" />
      <circle cx={x} cy={y - 0.6} r="3.1" fill="#2a1710" />
      <circle cx={x + 1.1} cy={y - 1.8} r="0.9" fill="#fff" />
      {line(`M${x - 9} ${y} Q ${x} ${y - 7.5} ${x + 9} ${y - 1}`, '#22130e', 1.8)}
    </g>
  );
}

function GroomBody() {
  return (
    <g filter="url(#paper)">
      {/* feet and sandals */}
      <path d="M112 566 h30 l4 18 h-40 Z M160 566 h30 l8 18 h-40 Z" fill="url(#skin-him)" />
      <path d="M104 582 h44 v8 h-44 Z M156 582 h44 v8 h-44 Z" fill="#2a1d18" />
      {/* cream mundu with gold kasavu */}
      <path d="M98 392 H208 L206 568 C 170 576 130 574 96 566 Z" fill="url(#mundu)" />
      {line('M156 398 C 150 460 166 520 172 570', '#e3d5ae', 3)}
      {line('M124 410 C 118 470 120 520 116 564', '#ece0bd', 2)}
      {line('M165 400 C 160 460 178 525 186 569', GOLD, 4)}
      {line('M98 562 C 135 571 172 572 205 564', GOLD, 5)}
      {/* kurta */}
      <rect x="131" y="138" width="30" height="36" fill={SKIN.himShade} />
      <path d="M124 164 C 98 172 80 182 76 206 L 92 232 L 90 420 C 130 430 180 430 218 418 L 214 232 L 228 202 C 214 180 190 172 168 164 C 156 180 136 180 124 164 Z" fill="url(#kurta)" />
      <path d="M124 164 C 98 172 80 182 76 206 L 92 232 L 90 420 C 130 430 180 430 218 418 L 214 232 L 228 202 C 214 180 190 172 168 164 C 156 180 136 180 124 164 Z" fill="url(#weave)" />
      <path d="M92 232 C 108 290 100 360 94 418 M214 232 C 200 300 208 360 214 416 M120 330 C 126 362 118 396 122 422" stroke="#c9ad74" strokeWidth="3" fill="none" opacity="0.55" />
      <path d="M124 164 C 136 180 156 180 168 164 L 164 160 C 154 172 138 172 128 160 Z" fill="#dcc393" />
      {line('M146 176 V262', '#d3b884', 3)}
      {[190, 212, 234, 254].map((y) => (
        <circle key={y} cx="146" cy={y} r="2.6" fill="#a8916a" />
      ))}
      {line('M90 418 C 130 428 180 428 218 416', '#d9bf8b', 2.5)}
    </g>
  );
}

function GroomHead() {
  return (
    <g filter="url(#paper)">
      <ellipse cx="103" cy="102" rx="8" ry="13" fill="url(#skin-him)" />
      <ellipse cx="189" cy="102" rx="8" ry="13" fill="url(#skin-him)" />
      <path d="M105 80 C 106 48 186 48 187 80 L 186 108 C 184 138 164 156 146 156 C 128 156 108 138 106 108 Z" fill="url(#skin-him)" />
      {/* beard and moustache */}
      <path d="M106 102 C 108 122 116 128 122 122 C 128 132 138 126 146 127 C 154 126 164 132 170 122 C 176 128 184 122 186 102 C 188 138 170 162 146 162 C 122 162 104 138 106 102 Z" fill="url(#hair)" />
      <path d="M126 127 C 134 118 142 120 146 123 C 150 120 158 118 166 127 C 156 126 150 129 146 128 C 142 129 136 126 126 127 Z" fill="url(#hair)" />
      {line('M135 134 Q 146 140 157 134', '#b06a5e', 4)}
      {line('M147 94 L 143 116 Q 147 120 153 116', SKIN.himShade, 2.4)}
      <Eye x={128} y={96} />
      <Eye x={165} y={96} />
      {line('M115 87 Q 128 79 140 85', HAIR, 5)}
      {line('M153 85 Q 165 79 178 87', HAIR, 5)}
      {/* swept-up quiff with short sides */}
      <path d="M104 96 C 98 68 100 52 112 40 C 122 14 160 8 190 22 C 184 24 182 26 180 30 C 194 40 194 66 188 96 C 184 80 182 70 174 62 C 154 70 128 62 118 68 C 110 74 108 84 104 96 Z" fill="url(#hair)" />
      {line('M122 50 C 134 30 156 22 178 26', '#4a3a38', 2.5)}
      {line('M128 60 C 142 44 160 38 180 42', '#4a3a38', 2)}
    </g>
  );
}

function Bride() {
  return (
    <g filter="url(#paper)">
      {/* hair behind */}
      <path d="M254 100 C 214 100 204 140 208 180 C 196 210 190 250 204 286 C 224 280 240 250 236 210 H 278 C 282 244 296 262 312 258 C 318 232 306 210 302 186 C 308 138 294 100 254 100 Z" fill="url(#hair)" />
      {/* jasmine */}
      {range(6).map((i) => (
        <circle key={i} cx={296 + Math.sin(i * 1.6) * 5} cy={134 + i * 9} r="6" fill="#fffaed" />
      ))}
      <rect x="244" y="190" width="23" height="32" fill={SKIN.herShade} />
      {/* blouse, gold sleeves and arms */}
      <path d="M236 214 C 214 220 202 228 198 244 L 196 300 L 222 302 L 228 262 L 232 330 H 284 L 288 262 L 292 302 L 316 300 L 314 244 C 308 228 294 220 274 214 C 264 236 246 236 236 214 Z" fill={BLOUSE} />
      <path d="M197 260 L 224 262 L 222 298 L 196 296 Z M290 262 L 315 260 L 316 296 L 292 298 Z" fill="url(#zari)" />
      {line('M196 298 L 222 300 M292 300 L 316 298', '#f4e3b0', 4, { strokeDasharray: '1 5' })}
      {/* purple silk saree */}
      <path d="M230 322 H 286 C 298 390 308 480 320 576 C 280 590 224 588 190 578 C 204 480 216 390 230 322 Z" fill="url(#silk)" />
      <path d="M230 322 H 286 C 298 390 308 480 320 576 C 280 590 224 588 190 578 C 204 480 216 390 230 322 Z" fill="url(#butta)" />
      {[234, 247, 260].map((x) => (
        <g key={x}>{line(`M${x + 4} 420 L ${x - 6} 540`, '#2c0f3d', 2.5)}</g>
      ))}
      <path d="M192 544 C 230 556 276 558 317 546 L 320 576 C 280 590 224 588 190 578 Z" fill="url(#zari)" />
      <path d="M192 544 C 230 556 276 558 317 546 L 320 576 C 280 590 224 588 190 578 Z" fill="url(#brocade)" />
      {line('M192 552 C 230 564 276 566 318 554', '#f2d28c', 3, { strokeDasharray: '3 5' })}
      {line('M192 540 C 230 552 276 554 317 542', BLOUSE, 3)}
      {/* pallu over her left shoulder */}
      <path d="M226 318 C 250 290 266 250 282 218 L 308 226 C 300 264 274 310 240 340 Z" fill={SAREE} />
      <path d="M280 217 L 310 227 C 302 270 276 316 236 346 C 222 400 214 450 200 500 L 210 420 C 214 380 222 350 228 330 C 258 300 274 250 280 217 Z" fill="url(#zari)" />
      <path d="M280 217 L 310 227 C 302 270 276 316 236 346 C 222 400 214 450 200 500 L 210 420 C 214 380 222 350 228 330 C 258 300 274 250 280 217 Z" fill="url(#brocade)" />
      {line('M294 226 C 284 268 262 308 234 336', '#f2d28c', 3, { strokeDasharray: '2 6' })}
      {/* waist belt */}
      {line('M229 328 Q 258 338 288 328', GOLD, 7)}
      {line('M229 333 Q 258 344 288 333', GOLD, 4, { strokeDasharray: '1 6' })}
      {/* forearms, bangles and clasped hands */}
      {line('M207 298 Q 214 350 250 370', SKIN.her, 17)}
      {line('M306 298 Q 300 352 264 372', SKIN.her, 17)}
      <path d="M244 364 C 254 356 268 360 272 372 C 268 386 256 390 246 382 Z" fill="url(#skin-her)" />
      {line('M249 374 q 8 6 16 2 M248 380 q 7 6 14 3', SKIN.herShade, 2)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {line(`M${225 + i * 4.5} ${363 - i * -2} l 11 -15`, i % 3 === 0 ? GOLD : '#8c1c48', 3.4)}
          {line(`M${279 - i * 4.5} ${363 - i * -2} l -11 -15`, i % 3 === 0 ? GOLD : '#8c1c48', 3.4)}
        </g>
      ))}
      {/* necklaces */}
      {line('M240 218 Q 255 240 271 218', GOLD, 5)}
      {line('M240 222 Q 255 248 271 222', '#f5d27c', 3, { strokeDasharray: '1 5' })}
      {line('M236 222 Q 238 268 256 290 Q 274 268 275 222', GOLD, 3.5, { strokeDasharray: '5 2' })}
      <circle cx="256" cy="292" r="10" fill={GOLD} />
      <circle cx="256" cy="292" r="4" fill="#a3203f" />
      {[247, 256, 265].map((x) => (
        <circle key={x} cx={x} cy={x === 256 ? 306 : 301} r="2.6" fill={GOLD} />
      ))}
      {/* face */}
      <path d="M222 148 C 224 112 288 112 290 148 C 291 184 274 208 256 208 C 238 208 221 184 222 148 Z" fill="url(#skin-her)" />
      <Eye x={240} y={157} />
      <Eye x={272} y={157} />
      {line('M229 147 Q 240 141 251 146', HAIR, 2.8)}
      {line('M261 146 Q 272 141 283 147', HAIR, 2.8)}
      {line('M256 158 L 253 174 Q 256 177 260 174', SKIN.herShade, 2)}
      <path d="M242 184 Q 256 186 270 184 Q 265 199 256 199 Q 247 199 242 184 Z" fill="#a3324a" />
      <path d="M245 186 Q 256 188 267 186 Q 262 192 256 192 Q 250 192 245 186 Z" fill="#fffaf2" />
      <circle cx="233" cy="178" r="6" fill="#d9705f" opacity="0.28" />
      <circle cx="279" cy="178" r="6" fill="#d9705f" opacity="0.28" />
      <circle cx="256" cy="142" r="2.6" fill="#7a1030" />
      {/* centre-parted hair */}
      <path d="M256 106 C 226 108 216 134 222 162 C 228 136 242 126 256 114 C 270 126 284 136 290 162 C 296 134 286 108 256 106 Z" fill="url(#hair)" />
      {/* maang tikka */}
      {line('M256 108 V 126', GOLD, 4, { strokeDasharray: '4 1' })}
      <circle cx="256" cy="130" r="6.5" fill={GOLD} />
      <circle cx="256" cy="130" r="2.4" fill="#a3203f" />
      {/* jhumkas */}
      {[221, 291].map((x) => (
        <g key={x} className="av-jhumka" fill={GOLD}>
          <circle cx={x} cy="174" r="3.5" />
          <path d={`M${x - 7} 187 q 7 -14 14 0 Z`} />
          <circle cx={x - 4} cy="191" r="1.8" />
          <circle cx={x + 4} cy="191" r="1.8" />
        </g>
      ))}
      {/* long curls falling over one shoulder */}
      {[
        ['M224 156 C 206 184 236 204 214 232 C 196 256 232 272 212 300', 17],
        ['M230 188 C 220 208 246 228 228 250 C 214 270 240 282 226 306', 13],
        ['M288 160 C 304 184 280 204 298 226 C 308 240 294 250 300 262', 13],
      ].map(([d, w]) => (
        <g key={d} className="av-curl">
          {line(d, HAIR, w)}
          {line(d, '#4a3a38', 2)}
        </g>
      ))}
    </g>
  );
}

// His arms are drawn last so they rest on her arm and shoulder, as in their photo.
function GroomArms() {
  return (
    <g filter="url(#paper)">
      {/* invisible box so the shadow filter does not crop the thick strokes */}
      <rect x="40" y="160" width="300" height="190" fill="none" />
      {line('M88 200 Q 66 232 74 276', '#f1ddb4', 34)}
      {line('M76 272 Q 82 290 100 296', '#e8d0a2', 30)}
      {line('M98 296 Q 148 322 194 298', SKIN.him, 17)}
      {line('M178 299 l 8 9', GOLD, 7)}
      <path d="M190 290 C 204 282 222 284 228 292 L 224 298 L 214 296 L 222 304 L 216 308 L 204 302 C 198 308 192 306 190 302 Z" fill="url(#skin-him)" />
      <path d="M302 232 C 312 232 320 240 318 250 L 312 254 L 310 244 L 307 256 L 301 254 L 302 244 L 297 250 L 294 244 Z" fill="url(#skin-him)" />
    </g>
  );
}

export default function Couple({ className = '' }) {
  return (
    <svg className={className} viewBox="50 0 290 600" role="img" aria-label="Illustration of Nidhun in a cream kurta and mundu beside Athira in a purple silk saree">
      <Cloth />
      <g className="av-groom">
        <GroomBody />
        <GroomHead />
      </g>
      <g className="av-bride">
        <Bride />
      </g>
      <g className="av-arms">
        <GroomArms />
      </g>
      {[[262, 126], [284, 296], [236, 332], [184, 296], [222, 560]].map(([x, y], i) => (
        <path key={i} className="av-glint" style={{ animationDelay: `${i * 0.7}s` }} d={`M${x} ${y - 9} Q ${x + 1.5} ${y - 1.5} ${x + 9} ${y} Q ${x + 1.5} ${y + 1.5} ${x} ${y + 9} Q ${x - 1.5} ${y + 1.5} ${x - 9} ${y} Q ${x - 1.5} ${y - 1.5} ${x} ${y - 9} Z`} fill="#fffbe6" />
      ))}
    </svg>
  );
}
