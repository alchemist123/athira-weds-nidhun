import { ArchTop, Bells, Flourish } from '../art/Ornaments.jsx';
import { wedding, couple } from '../wedding.js';
import { calendarFile } from '../time.js';

const MapLink = ({ url, label }) => (
  <a className="btn" href={url} target="_blank" rel="noreferrer">
    {label}
  </a>
);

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
