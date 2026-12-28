export function timeLeft(target, now = Date.now()) {
  const ms = Math.max(0, new Date(target).getTime() - now);
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: ms === 0,
  };
}

const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
const escapeText = (t) => t.replace(/[\\;,]/g, (c) => '\\' + c);

export function calendarFile({ title, location, start, end }) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//athira-nidhun//EN',
    'BEGIN:VEVENT',
    'UID:wedding-20270126@athira-nidhun',
    `DTSTAMP:${stamp(start)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${escapeText(title)}`,
    `LOCATION:${escapeText(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
