import Nirapara from './Nirapara.jsx';
import Gopuram, { PASTEL, GILDED } from './Gopuram.jsx';
import Lamp from './Lamp.jsx';
import { BananaLeaf, Marigold } from './Flora.jsx';
import { Cloud, Lotus, LotusShape } from './Ornaments.jsx';

const range = (n) => Array.from({ length: n }, (_, i) => i);

// Paper-cut wedding stage with the nirapara.
export function PaperStage({ photo, alt }) {
  return (
    <div className="stage">
      <Cloud className="stage-cloud one" fill="#f7e8d3" />
      <Cloud className="stage-cloud two" fill="#f7e8d3" />
      <Gopuram tiers={5} palette={PASTEL} className="stage-tower main" />
      <Gopuram tiers={3} palette={PASTEL} className="stage-tower left" />
      <Gopuram tiers={3} palette={PASTEL} className="stage-tower right" />
      <div className="stage-floor" />
      <BananaLeaf className="stage-leaf l1" />
      <BananaLeaf className="stage-leaf l2" />
      <BananaLeaf className="stage-leaf r1" />
      <BananaLeaf className="stage-leaf r2" />
      {photo ? <img className="stage-photo" src={photo} alt={alt} /> : <Nirapara className="stage-offering" />}
      <Lamp className="stage-lamp left" />
      <Lamp className="stage-lamp right" />
      <Lotus className="stage-lotus left" />
      <Lotus className="stage-lotus right" />
      <svg className="stage-petals" viewBox="0 0 400 50" aria-hidden="true">
        <g filter="url(#paper)">
          {range(17).map((i) => (
            <Marigold key={i} x={12 + i * 23.5} y={26 + Math.sin(i) * 3} r={13} tone={['#e88a98', '#f29a0c', '#fdf3dc'][i % 3]} />
          ))}
        </g>
      </svg>
    </div>
  );
}

// Embossed ivory trees and hills.
export function IvoryBranch({ className = '' }) {
  const fans = [[70, 60], [155, 46], [215, 112], [120, 128], [52, 165], [160, 196], [92, 250], [235, 205]];
  return (
    <svg className={className} viewBox="0 0 280 380" aria-hidden="true">
      <g filter="url(#relief)" fill="#efdcc0">
        <path d="M0 380 C 40 300 30 240 90 190 C 140 150 120 100 165 62 C 130 96 150 150 108 186 C 160 176 190 140 214 122 C 190 160 150 196 96 212 C 60 250 72 320 40 380 Z" />
        {fans.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            {range(11).map((i) => (
              <ellipse key={i} cx="0" cy="-24" rx="6.5" ry="24" transform={`rotate(${-100 + i * 20})`} />
            ))}
            <circle r="9" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function IvoryHills({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 800 220" preserveAspectRatio="none" aria-hidden="true">
      <g filter="url(#relief)">
        <path d="M0 220 V120 L50 74 L90 104 L150 30 L215 118 L262 92 L330 220 Z" fill="#ead3b4" />
        <path d="M800 220 V100 L740 52 L690 108 L630 46 L560 140 L520 118 L450 220 Z" fill="#ead3b4" />
        <path d="M0 220 V170 L80 128 L150 176 L210 150 L290 220 Z" fill="#8f2a20" />
        <path d="M800 220 V160 L720 118 L650 176 L590 154 L500 220 Z" fill="#8f2a20" />
      </g>
    </svg>
  );
}

// Red and gold finale with a golden temple.
export function GoldenFinale() {
  const sprig = (x, y, s, flip = 1) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${flip * s} ${s})`}>
      <path d="M0 140 C 10 80 0 50 30 0 M6 90 C -20 70 -34 46 -30 24 M12 66 C 40 56 56 36 58 14" stroke="url(#gold)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <LotusShape x={30} y={6} s={0.34} tones={['#8a5414', '#b78635', '#d2a853', '#f8dc8c']} />
      <LotusShape x={-30} y={28} s={0.26} tones={['#8a5414', '#b78635', '#d2a853', '#f8dc8c']} />
      <LotusShape x={60} y={20} s={0.22} tones={['#8a5414', '#b78635', '#d2a853', '#f8dc8c']} />
    </g>
  );
  return (
    <div className="finale" aria-hidden="true">
      <svg className="finale-back" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice">
        <g filter="url(#paper)">
          <path d="M0 420 V150 C 80 60 130 40 200 90 C 270 140 300 250 380 420 Z" fill="#a8434a" />
          <path d="M800 420 V130 C 720 40 660 30 590 92 C 520 150 500 260 420 420 Z" fill="#a8434a" />
        </g>
      </svg>
      <Gopuram tiers={2} palette={GILDED} className="finale-tower side-left" />
      <Gopuram tiers={2} palette={GILDED} className="finale-tower side-right" />
      <Gopuram tiers={6} palette={GILDED} className="finale-tower" />
      <svg className="finale-front" viewBox="0 0 800 260" preserveAspectRatio="xMidYMax slice">
        <g filter="url(#paper)">
          <path d="M800 260 V30 C 740 40 700 90 650 110 C 590 134 540 190 420 260 Z" fill="#b78635" />
          <path d="M800 260 V110 C 730 110 690 170 620 190 C 570 206 540 235 500 260 Z" fill="#d2a853" />
          <path d="M0 260 V70 C 70 70 110 120 180 138 C 260 160 300 215 470 260 Z" fill="#7a1a14" />
          {sprig(80, 110, 1)}
          {sprig(210, 170, 0.7)}
          {sprig(700, 120, 0.9, -1)}
        </g>
      </svg>
    </div>
  );
}
