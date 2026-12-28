import { Garlands, Marigold } from '../art/Flora.jsx';
import { ArchTop, Bells, Flourish, Lotus } from '../art/Ornaments.jsx';
import { haldi, wedding, couple } from '../wedding.js';
import { calendarFile } from '../time.js';

const MapLink = ({ url, label }) => (
  <a className="btn" href={url} target="_blank" rel="noreferrer">
    {label}
  </a>
);

const YELLOWS = ['#e8590c', '#f57c00', '#ffa000', '#ffca28'];

export function Haldi() {
  return (
    <section className="haldi grain" aria-labelledby="haldi-title">
      <Garlands tone="#e8590c" />
      <h2 id="haldi-title" className="title">Haldi</h2>
      <p>An evening of turmeric, marigolds, music and family.</p>
      <svg className="uruli" viewBox="0 0 320 170" aria-hidden="true">
        <g filter="url(#paper)">
          <path d="M30 70 H290 C 282 130 230 156 160 156 S 38 130 30 70 Z" fill="url(#gold)" />
          <ellipse cx="160" cy="70" rx="132" ry="30" fill="#e0ab3a" />
          <ellipse cx="160" cy="72" rx="112" ry="21" fill="#ffc400" />
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={52 + i * 19.6} cy={108 + Math.sin((i / 11) * Math.PI) * 22} r="4.5" fill="#f8dc8c" />
          ))}
        </g>
        {[[110, 68, 20], [182, 76, 16, '#e8590c'], [220, 66, 13], [34, 142, 22], [70, 156, 14, '#e8590c'], [284, 146, 20, '#e8590c']].map(([x, y, r, tone]) => (
          <g key={x} filter="url(#paper)">
            <Marigold x={x} y={y} r={r} tone={tone} />
          </g>
        ))}
      </svg>
      <Lotus className="haldi-lotus left" tones={YELLOWS} />
      <Lotus className="haldi-lotus right" tones={YELLOWS} />
      {haldi.date ? (
        <>
          <p className="when">{haldi.date}</p>
          {haldi.time && <p>{haldi.time}</p>}
          <p className="venue">{haldi.venue || 'Venue to be announced'}</p>
          {haldi.mapUrl && <MapLink url={haldi.mapUrl} label="Open Haldi map" />}
        </>
      ) : (
        <p className="when">Date and venue coming soon</p>
      )}
    </section>
  );
}

function saveToCalendar() {
  const file = calendarFile({
    title: `Wedding of ${couple.bride} and ${couple.groom}`,
    location: `${wedding.hall.name}, ${wedding.hall.place}`,
    start: wedding.start,
    end: wedding.end,
  });
  const url = URL.createObjectURL(new Blob([file], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'athira-nidhun-wedding.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Place({ heading, place, button }) {
  return (
    <article className="panel">
      <ArchTop />
      <div className="panel-body">
        <h3>{heading}</h3>
        <p className="venue">{place.name}</p>
        <p>{place.place}</p>
        <MapLink url={place.mapUrl} label={button} />
      </div>
    </article>
  );
}

export function Wedding() {
  return (
    <section className="ceremony royal grain" aria-labelledby="wedding-title">
      <Bells className="bells left" />
      <Bells className="bells right" />
      <Flourish className="flourish bl" />
      <Flourish className="flourish br" />
      <h2 id="wedding-title" className="title">The wedding</h2>
      <p className="when">{wedding.dateText}</p>
      <p>Muhurtham from {wedding.timeText}</p>
      <div className="places">
        <Place heading="Thalikettu" place={wedding.thalikettu} button="Open temple map" />
        <Place heading="Wedding" place={wedding.hall} button="Open hall map" />
      </div>
      <button type="button" className="btn ghost" onClick={saveToCalendar}>
        Add to calendar
      </button>
    </section>
  );
}
