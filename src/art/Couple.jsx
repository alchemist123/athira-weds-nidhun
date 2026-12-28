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
const soft = (d, fill, opacity) => <path d={d} fill={fill} opacity={opacity} />;
const line = (d, color, width, extra) => <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" {...extra} />;

function Eye({ x, y, lashes }) {
  return (
    <g className="av-eye">
      <path d={`M${x - 8.5} ${y} C ${x - 4} ${y - 6} ${x + 4} ${y - 6} ${x + 8.5} ${y - 0.5} C ${x + 3} ${y + 4} ${x - 4} ${y + 4} ${x - 8.5} ${y} Z`} fill="#fbf4ea" />
      <circle cx={x} cy={y - 0.8} r="3.7" fill="#3a1f12" />
      <circle cx={x} cy={y - 0.8} r="1.8" fill="#0d0604" />
      <circle cx={x + 1.4} cy={y - 2.2} r="1" fill="#fff" />
      {line(`M${x - 9.5} ${y + 0.3} C ${x - 4} ${y - 7.5} ${x + 4} ${y - 7.5} ${x + 9.5} ${y - 1}`, '#190d09', lashes ? 2.4 : 1.7)}
      {lashes && line(`M${x + 8} ${y - 2.6} l 4.5 -2.6 M${x - 8} ${y - 2} l -3 -2`, '#190d09', 1.4)}
      {line(`M${x - 7} ${y - 8} Q ${x} ${y - 11} ${x + 7} ${y - 8}`, '#5a2f1c', 0.8, { opacity: 0.45 })}
      {line(`M${x - 6} ${y + 4} Q ${x} ${y + 5.5} ${x + 6} ${y + 3.5}`, '#5a2f1c', 0.8, { opacity: 0.4 })}
    </g>
  );
}

// A hand built from a palm and separate fingers.
function Hand({ palm, fingers, width = 6.4 }) {
  return (
    <g>
      <path d={palm} fill="url(#skin-him)" />
      {fingers.map((d) => (
        <g key={d}>
          {line(d, '#6f3f28', width + 1.2)}
          {line(d, '#9c6344', width)}
        </g>
      ))}
    </g>
  );
}

const KURTA = 'M128 162 C 108 170 84 174 76 196 C 72 232 86 300 84 340 C 80 380 80 402 80 424 C 118 436 176 436 214 422 C 210 380 206 340 208 300 C 212 262 222 226 220 196 C 210 178 188 170 164 162 C 154 178 138 178 128 162 Z';

function GroomBody() {
  return (
    <g filter="url(#paper)">
      <ellipse cx="190" cy="590" rx="150" ry="9" fill="#3a1d08" opacity="0.18" />
      {/* feet and sandals */}
      {[112, 160].map((x) => (
        <g key={x}>
          <path d={`M${x + 4} 560 h22 c 2 10 10 14 12 22 c -10 6 -30 6 -40 0 c 2 -8 6 -12 6 -22 Z`} fill="url(#skin-him)" />
          {line(`M${x + 6} 582 q 2 -5 5 0 q 3 -5 6 0 q 3 -5 6 0 q 3 -4 6 0`, '#6f3f28', 1)}
          {line(`M${x + 2} 576 Q ${x + 18} 568 ${x + 36} 577`, '#24150f', 5)}
          <path d={`M${x - 3} 583 h44 q 2 7 -6 8 h-32 q -8 -1 -6 -8 Z`} fill="#24150f" />
        </g>
      ))}
      {/* mundu */}
      <path d="M94 404 C 122 398 180 398 208 404 C 212 460 210 520 204 570 C 172 578 130 578 96 570 C 90 520 90 460 94 404 Z" fill="url(#mundu)" />
      {soft('M118 420 C 108 480 112 530 104 571 L 122 573 C 120 520 122 470 130 420 Z', '#b9a57a', 0.28)}
      {soft('M160 418 C 156 470 176 520 180 575 L 196 573 C 188 520 172 470 176 418 Z', '#b9a57a', 0.22)}
      {line('M152 412 C 146 470 162 524 166 575', '#d9c795', 2)}
      {line('M164 412 C 158 470 176 524 182 574', '#d9a62e', 5)}
      {line('M172 412 C 167 470 184 524 190 573', '#f3d279', 1.6)}
      {line('M97 562 C 134 571 172 571 205 562', '#d9a62e', 6)}
      {line('M96 553 C 134 561 172 561 205 553', '#d9a62e', 1.4)}
      {/* neck */}
      <path d="M129 132 C 131 150 130 160 124 166 C 138 182 156 182 168 166 C 161 158 161 146 162 132 Z" fill="url(#skin-him)" />
      {soft('M129 138 C 138 156 154 156 162 138 L 161 150 C 152 164 140 164 130 150 Z', '#4a2414', 0.35)}
      {/* kurta */}
      <path d={KURTA} fill="url(#kurta)" />
      <path d={KURTA} fill="url(#weave)" opacity="0.8" />
      {soft('M84 210 C 100 262 90 330 92 420 L 80 424 C 80 380 88 320 82 270 C 78 240 76 220 84 210 Z', '#8a6a2c', 0.22)}
      {soft('M214 214 C 196 270 200 350 204 424 L 214 422 C 208 360 206 300 214 250 Z', '#8a6a2c', 0.3)}
      {soft('M106 300 C 124 312 132 340 128 372 C 122 344 114 322 102 312 Z', '#a5833f', 0.25)}
      {soft('M178 330 C 166 360 168 392 176 428 L 186 428 C 176 392 174 362 184 336 Z', '#a5833f', 0.2)}
      {/* collar and placket */}
      <path d="M126 160 C 134 176 158 176 166 160 L 171 165 C 162 186 132 186 121 165 Z" fill="#ecd7a6" stroke="#c6a662" strokeWidth="1.2" />
      <path d="M141 180 h12 v86 l -6 6 l -6 -6 Z" fill="#efdcae" stroke="#c6a662" strokeWidth="1.2" />
      {[192, 212, 232, 252].map((y) => (
        <g key={y}>
          <circle cx="147" cy={y} r="3" fill="#cdb98c" />
          <circle cx="146.2" cy={y - 0.8} r="1.1" fill="#fff6dc" />
        </g>
      ))}
      {line('M84 414 C 118 426 176 426 211 413', '#cfae66', 2, { strokeDasharray: '5 3' })}
    </g>
  );
}

function GroomHead() {
  const face = 'M109 76 C 110 46 182 46 183 76 C 185 92 183 108 180 118 C 175 134 162 150 146 152 C 130 150 117 134 112 118 C 108 108 107 92 109 76 Z';
  return (
    <g filter="url(#paper)">
      {[[107, 1], [185, -1]].map(([x, side]) => (
        <g key={x}>
          <path d={`M${x + side * 4} 88 C ${x - side * 10} 82 ${x - side * 8} 112 ${x + side * 5} 116 Z`} fill="url(#skin-him)" />
          {line(`M${x + side * 1} 93 q ${-side * 6} 3 ${side * 1} 14`, '#6f3f28', 1.4)}
        </g>
      ))}
      <path d={face} fill="url(#skin-him)" />
      {soft('M183 76 C 185 100 180 130 160 148 C 172 128 174 100 170 80 Z', '#4a2414', 0.28)}
      {soft('M122 108 q 10 -5 18 1 q -8 8 -18 -1 Z', '#f0b48e', 0.2)}
      {soft('M134 66 q 14 -7 30 0 q -14 6 -30 0 Z', '#f6c6a0', 0.22)}
      {/* trimmed beard that follows the jaw */}
      <path d="M110 92 C 112 112 116 116 122 114 C 122 126 130 126 134 122 C 140 118 152 118 158 122 C 162 126 170 126 170 114 C 176 116 180 112 182 92 C 186 120 176 144 164 154 C 154 162 138 162 128 154 C 116 144 106 120 110 92 Z" fill="url(#hair)" />
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 21) * Math.PI;
        const x = 146 - Math.cos(a) * 30;
        const y = 124 + Math.sin(a) * 30;
        return <path key={i} d={`M${x} ${y} l ${-Math.cos(a) * 3} ${Math.sin(a) * 4}`} stroke="#4a342c" strokeWidth="1" />;
      })}
      <path d="M128 130 C 134 120 143 121 146 124 C 149 121 158 120 164 130 C 156 127 150 130 146 128 C 142 130 136 127 128 130 Z" fill="url(#hair)" />
      <path d="M135 132 Q 146 130 157 132 Q 152 140 146 140 Q 140 140 135 132 Z" fill="#9d5750" />
      {line('M136 133 Q 146 136 156 133', '#6d302c', 1.2)}
      {/* nose */}
      {line('M149 92 C 149 102 152 108 154 112', '#6f3f28', 1.6, { opacity: 0.7 })}
      {line('M139 113 q 2 5 7 4 q 5 2 9 -3', '#6f3f28', 2)}
      {soft('M144 92 C 144 102 143 108 141 112 L 146 112 Z', '#eab08a', 0.3)}
      <Eye x={129} y={94} />
      <Eye x={164} y={94} />
      <path d="M114 86 C 122 77 134 77 141 83 L 139 87 C 132 83 123 82 114 86 Z" fill="url(#hair)" />
      <path d="M178 86 C 170 77 158 77 151 83 L 153 87 C 160 83 169 82 178 86 Z" fill="url(#hair)" />
      {/* swept-up hair */}
      <path d="M108 98 C 101 80 100 58 110 44 C 112 30 124 20 138 18 C 152 8 178 10 194 24 C 188 24 184 26 182 29 C 192 36 192 48 190 56 C 190 72 188 84 183 98 C 182 82 180 72 174 64 C 164 70 150 64 138 64 C 126 64 120 68 116 74 C 111 82 110 90 108 98 Z" fill="url(#hair)" />
      {['M118 62 C 122 40 146 22 186 24', 'M126 60 C 134 42 156 30 182 32', 'M138 60 C 148 46 166 40 184 44', 'M154 62 C 162 52 176 50 186 56', 'M118 54 C 122 36 136 24 152 18', 'M112 84 C 110 74 112 66 116 60', 'M181 82 C 183 74 182 68 179 62'].map((d, i) => (
        <g key={d}>{line(d, i % 2 ? '#6b4c42' : '#4a3430', i % 2 ? 1 : 1.8)}</g>
      ))}
    </g>
  );
}

const BLOUSE_BODY = 'M238 208 C 224 216 206 220 200 236 C 196 252 204 262 226 258 C 232 280 234 304 232 326 L 284 326 C 282 304 284 280 290 258 C 312 262 320 252 314 236 C 308 220 290 216 272 208 C 264 232 248 232 238 208 Z';
const SKIRT = 'M231 322 C 246 330 270 330 286 322 C 300 366 300 420 306 470 C 310 510 318 548 322 574 C 288 590 226 590 188 576 C 198 540 208 500 212 456 C 216 410 218 362 231 322 Z';
const PALLU = 'M278 210 C 292 214 304 218 312 226 C 308 270 286 310 248 340 C 232 354 222 388 214 430 C 208 462 204 488 198 506 C 200 460 204 410 214 372 C 222 342 232 326 244 314 C 264 290 278 252 278 210 Z';

function Bride() {
  const face = 'M225 144 C 225 116 285 116 286 144 C 288 160 283 176 276 188 C 270 198 263 205 255 206 C 247 205 240 198 234 188 C 227 176 223 160 225 144 Z';
  return (
    <g filter="url(#paper)">
      {/* hair behind */}
      <path d="M255 100 C 222 100 210 130 210 160 C 210 186 196 196 200 222 C 204 244 190 252 196 276 C 200 292 214 290 226 282 C 222 266 240 254 236 232 L 280 232 C 276 252 292 262 290 280 C 304 288 320 280 314 260 C 308 244 320 232 312 214 C 300 196 308 178 302 156 C 300 122 286 100 255 100 Z" fill="url(#hair)" />
      {['M214 180 C 204 204 222 218 206 246 C 198 262 208 276 214 280', 'M296 180 C 308 204 290 220 304 244 C 312 260 300 270 304 278'].map((d) => (
        <g key={d}>{line(d, '#5a3f38', 1.4)}</g>
      ))}
      {/* jasmine */}
      {range(9).map((i) => {
        const x = 291 + Math.sin(i * 0.7) * 9;
        const y = 126 + i * 8;
        return (
          <g key={i}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={x} cy={y - 3.6} rx="2.4" ry="4" fill="#fffaee" stroke="#d9cda8" strokeWidth="0.5" transform={`rotate(${a + i * 20} ${x} ${y})`} />
            ))}
            <circle cx={x} cy={y} r="1.5" fill="#f2c94c" />
          </g>
        );
      })}
      {/* neck */}
      <path d="M245 188 C 246 202 244 210 238 214 C 248 232 264 232 272 214 C 266 210 264 202 265 188 Z" fill="url(#skin-her)" />
      {soft('M245 194 C 251 210 259 210 265 194 L 265 202 C 259 214 251 214 245 202 Z', '#6a331c', 0.3)}
      {/* arms */}
      <path d="M200 252 C 196 278 200 298 208 310 C 218 330 232 352 244 370 L 256 360 C 244 340 232 318 226 300 C 224 284 224 268 224 254 Z" fill="url(#skin-her)" />
      <path d="M314 252 C 318 278 314 298 307 310 C 298 330 282 354 270 372 L 258 362 C 270 340 282 318 288 300 C 290 284 290 268 290 254 Z" fill="url(#skin-her)" />
      {/* blouse with zari sleeves */}
      <path d={BLOUSE_BODY} fill={BLOUSE} />
      {soft('M232 262 C 240 284 240 306 236 326 L 232 326 C 234 304 232 280 226 258 Z', '#2b0618', 0.4)}
      {['M200 240 C 210 236 220 244 226 256 L 224 286 L 197 284 Z', 'M314 240 C 304 236 294 244 290 256 L 290 286 L 316 284 Z'].map((d) => (
        <g key={d}>
          <path d={d} fill="url(#zari)" />
          <path d={d} fill="url(#brocade)" />
        </g>
      ))}
      {line('M197 284 L 224 286 M290 286 L 316 284', '#fbeec2', 4.5, { strokeDasharray: '1.5 4' })}
      {/* saree skirt with pleats */}
      <path d={SKIRT} fill="url(#silk)" />
      <path d={SKIRT} fill="url(#butta)" opacity="0.9" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {soft(`M${238 + i * 12} 340 C ${234 + i * 14} 420 ${222 + i * 19} 500 ${214 + i * 24} 582 L ${225 + i * 24} 583 C ${232 + i * 19} 500 ${240 + i * 14} 420 ${241 + i * 12} 340 Z`, '#14041f', 0.45)}
          {line(`M${242 + i * 12} 342 C ${243 + i * 14} 420 ${236 + i * 19} 500 ${228 + i * 24} 583`, '#8d55ab', 1.1, { opacity: 0.6 })}
        </g>
      ))}
      <path d="M192 544 C 228 558 284 560 318 546 L 322 574 C 288 590 226 590 188 576 Z" fill="url(#zari)" />
      <path d="M192 544 C 228 558 284 560 318 546 L 322 574 C 288 590 226 590 188 576 Z" fill="url(#brocade)" />
      {line('M193 540 C 228 554 284 556 317 542', BLOUSE, 3.5)}
      {line('M191 556 C 228 571 286 572 319 558', '#fbe3a4', 2.4, { strokeDasharray: '2 4' })}
      {line('M190 568 C 228 583 286 584 320 569', '#8d5a2c', 1.5)}
      {/* pallu */}
      <path d={PALLU} fill="url(#zari)" />
      <path d={PALLU} fill="url(#brocade)" />
      {line('M278 210 C 278 252 264 290 244 314 C 222 340 204 400 198 506', BLOUSE, 3)}
      {line('M308 228 C 302 270 282 306 248 334 C 230 352 218 396 208 468', '#fbe3a4', 2, { strokeDasharray: '2 5' })}
      {line('M290 222 C 288 262 270 300 240 326', '#8d5a2c', 1.2)}
      {/* waist belt */}
      {line('M231 322 Q 258 334 286 322', '#d9a234', 8)}
      {range(10).map((i) => (
        <circle key={i} cx={235 + i * 5.4} cy={330 + Math.sin((i / 9) * Math.PI) * 5} r="2.3" fill="#f6d67a" />
      ))}
      {/* bangles */}
      {range(5).map((i) => (
        <g key={i}>
          {line(`M${229 + i * 2.6} ${352 + i * 4} l 12 -7`, i % 2 ? GOLD : '#8c1c48', 3.4)}
          {line(`M${283 - i * 2.6} ${352 + i * 4} l -12 -7`, i % 2 ? GOLD : '#8c1c48', 3.4)}
        </g>
      ))}
      {/* clasped hands with henna */}
      <path d="M241 364 C 250 356 266 358 274 368 C 276 380 268 392 256 394 C 244 392 238 376 241 364 Z" fill="url(#skin-her)" />
      {['M246 368 C 254 374 264 378 272 378', 'M244 375 C 252 382 260 386 268 385', 'M245 382 C 251 389 257 392 263 391', 'M270 366 C 262 368 256 374 254 382'].map((d) => (
        <g key={d}>
          {line(d, '#8d5038', 6.6)}
          {line(d, '#c68b66', 5.2)}
        </g>
      ))}
      <circle cx="262" cy="367" r="4" fill="none" stroke="#8a2f16" strokeWidth="1.2" strokeDasharray="1.5 1.5" />
      {/* necklaces */}
      {line('M241 212 Q 255 236 270 212', '#d9a234', 5.5)}
      {range(9).map((i) => (
        <circle key={i} cx={242 + i * 3.4} cy={217 + Math.sin((i / 8) * Math.PI) * 11} r="2" fill="#fbe08c" />
      ))}
      {line('M237 214 C 236 250 244 276 256 290 C 268 276 275 250 275 214', '#d9a234', 4)}
      {line('M237 214 C 236 250 244 276 256 290 C 268 276 275 250 275 214', '#fbe3a4', 2, { strokeDasharray: '1 5' })}
      <circle cx="256" cy="295" r="10.5" fill="#d9a234" stroke="#fbe3a4" strokeWidth="1.5" strokeDasharray="2 2" />
      <circle cx="256" cy="295" r="4.2" fill="#a3203f" />
      {[247, 256, 265].map((x) => (
        <circle key={x} cx={x} cy={x === 256 ? 310 : 306} r="2.8" fill="#f6d67a" />
      ))}
      {/* face */}
      <path d={face} fill="url(#skin-her)" />
      {soft('M286 144 C 288 170 274 196 260 205 C 274 186 278 166 276 144 Z', '#8a4a2c', 0.22)}
      {soft('M230 172 q 9 -7 18 0 q -9 9 -18 0 Z M264 172 q 9 -7 18 0 q -9 9 -18 0 Z', '#e0605a', 0.22)}
      <Eye x={240} y={155} lashes />
      <Eye x={271} y={155} lashes />
      <path d="M227 145 C 234 137 244 138 251 142 L 250 144.5 C 242 142 235 141 227 145 Z" fill={HAIR} />
      <path d="M284 145 C 277 137 267 138 260 142 L 261 144.5 C 269 142 276 141 284 145 Z" fill={HAIR} />
      {line('M258 158 C 258 165 260 169 261 172', '#9a5a3e', 1.3, { opacity: 0.7 })}
      {line('M250 173 q 2 4 6 3 q 4 1 7 -3', '#9a5a3e', 1.7)}
      <circle cx="262" cy="171" r="1.5" fill="#fbe08c" />
      <path d="M242 183 C 248 180 252 180 255.5 182 C 259 180 263 180 269 183 C 265 194 260 197 255.5 197 C 251 197 246 194 242 183 Z" fill="#a82f47" />
      <path d="M245 184 C 251 186 260 186 266 184 C 262 190 259 191 255.5 191 C 252 191 249 190 245 184 Z" fill="#fffaf3" />
      {line('M248 194 Q 255 197 263 194', '#d46a7a', 1.2)}
      <circle cx="255.5" cy="138" r="2.7" fill="#7a1030" />
      {/* centre-parted hair */}
      <path d="M255.5 102 C 228 102 218 124 219 150 C 219 164 222 172 224 178 C 224 150 232 134 244 126 C 250 122 254 116 255.5 110 C 257 116 261 122 267 126 C 279 134 288 150 287 178 C 290 170 293 162 292 150 C 293 124 283 102 255.5 102 Z" fill="url(#hair)" />
      {['M252 108 C 236 112 224 128 222 150', 'M253 114 C 242 120 230 132 226 148', 'M259 108 C 275 112 287 128 289 150', 'M258 114 C 269 120 281 132 285 148'].map((d) => (
        <g key={d}>{line(d, '#5a3f38', 1.2)}</g>
      ))}
      {/* maang tikka */}
      {line('M255.5 104 V 122', '#d9a234', 4.5, { strokeDasharray: '4 1' })}
      <path d="M247 128 a 8.5 8.5 0 0 1 17 0 q -8.500 9 -17 0 Z" fill="#d9a234" />
      <circle cx="255.5" cy="126" r="3" fill="#a3203f" />
      {range(5).map((i) => (
        <circle key={i} cx={247.500 + i * 4} cy={134 + Math.sin((i / 4) * Math.PI) * 3} r="1.6" fill="#fbe08c" />
      ))}
      {/* long curls, mostly over her right shoulder */}
      {[
        ['M218 166 C 200 188 226 204 208 226 C 192 246 230 258 214 278 C 204 290 210 300 220 300', 11],
        ['M220 204 C 208 220 244 228 230 248 C 216 266 246 278 230 298 C 224 306 228 312 234 312', 9],
        ['M293 170 C 308 188 286 204 302 222 C 314 236 296 248 304 262', 9],
      ].map(([d, w]) => (
        <g key={d} className="av-curl">
          {line(d, '#140d0c', w)}
          {line(d, '#3f2b26', w * 0.3)}
        </g>
      ))}
      {/* jhumkas */}
      {[224, 287].map((x) => (
        <g key={x} className="av-jhumka">
          <circle cx={x} cy="171" r="3.6" fill="#f6d67a" />
          <path d={`M${x - 7.5} 186 C ${x - 7} 172 ${x + 7} 172 ${x + 7.5} 186 Z`} fill="#d9a234" />
          {[-6, -2, 2, 6].map((dx) => (
            <circle key={dx} cx={x + dx} cy="189.5" r="1.8" fill="#fbe08c" />
          ))}
        </g>
      ))}
    </g>
  );
}

// His arms are drawn last so they rest on her arm and shoulder, as in their photo.
function GroomArms() {
  return (
    <g filter="url(#paper)">
      {/* invisible box so the shadow filter does not crop the arms */}
      <rect x="40" y="160" width="300" height="190" fill="none" />
      {/* sleeve, rolled cuff and forearm */}
      <path d="M100 176 C 82 180 72 192 68 212 C 62 236 56 256 58 274 C 60 290 74 298 88 292 L 106 280 C 100 272 94 266 92 258 C 98 240 104 222 106 208 Z" fill="url(#kurta)" />
      <path d="M100 176 C 82 180 72 192 68 212 C 62 236 56 256 58 274 C 60 290 74 298 88 292 L 106 280 C 100 272 94 266 92 258 C 98 240 104 222 106 208 Z" fill="url(#weave)" opacity="0.8" />
      {line('M70 246 C 80 252 88 254 94 252 M64 262 C 74 268 84 268 92 262', '#c4a566', 1.6)}
      <path d="M84 270 C 104 286 138 298 188 290 L 192 306 C 150 320 106 314 76 292 Z" fill="url(#skin-him)" />
      {soft('M78 292 C 108 313 150 318 192 306 L 190 301 C 150 311 108 306 80 286 Z', '#3c1c0e', 0.3)}
      <path d="M58 272 C 70 284 84 278 98 262 C 104 268 108 276 106 282 C 94 296 72 304 62 292 Z" fill="#ecd7a6" stroke="#c6a662" strokeWidth="1.2" />
      {line('M178 290 C 182 296 182 302 180 309', '#e9b949', 5.5)}
      {line('M178 290 C 182 296 182 302 180 309', '#fff0b8', 1.4, { strokeDasharray: '1.5 2.5' })}
      <Hand
        palm="M186 290 C 196 284 208 284 214 290 L 214 304 C 204 310 194 310 188 306 Z"
        fingers={['M208 290 C 218 288 224 291 229 295', 'M209 296 C 218 296 223 300 227 305', 'M207 302 C 214 304 218 308 221 312', 'M194 289 C 200 282 208 281 213 283']}
      />
      {/* other hand on her far shoulder */}
      <Hand
        width={5.6}
        palm="M300 224 C 310 222 320 228 322 238 L 310 244 C 304 240 298 234 300 224 Z"
        fingers={['M318 234 C 320 244 318 252 315 258', 'M312 238 C 312 248 310 255 307 261', 'M306 238 C 304 246 302 251 299 255']}
      />
    </g>
  );
}

export default function Couple({ className = '' }) {
  return (
    <svg className={className} viewBox="40 0 300 600" role="img" aria-label="Illustration of Nidhun in a cream kurta and mundu beside Athira in a purple silk saree">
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
