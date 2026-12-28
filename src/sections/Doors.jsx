import { couple, wedding } from '../wedding.js';

function Leaf({ side }) {
  return (
    <div className={`door door-${side}`} aria-hidden="true">
      {Array.from({ length: 4 }, (_, i) => (
        <div className="door-panel" key={i}>
          <span className="stud" />
        </div>
      ))}
    </div>
  );
}

export default function Doors({ open, onOpen }) {
  return (
    <div className={`doors ${open ? 'is-open' : ''}`} inert={open}>
      <Leaf side="left" />
      <Leaf side="right" />
      <div className="doors-card">
        <p className="doors-names">
          {couple.bride} <span>&amp;</span> {couple.groom}
        </p>
        <p>{wedding.dateText}</p>
        <button type="button" className="btn" onClick={onOpen}>
          Open the invitation
        </button>
      </div>
    </div>
  );
}
