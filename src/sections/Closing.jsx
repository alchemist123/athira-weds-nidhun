import { useEffect, useState } from 'react';
import { PaperStage, IvoryBranch, IvoryHills, GoldenFinale } from '../art/Scenes.jsx';
import { ArchTop, Bells, Flourish } from '../art/Ornaments.jsx';
import { couple, wedding, contact, media } from '../wedding.js';
import { timeLeft } from '../time.js';

export function TwoOfThem() {
  return (
    <section className="pair grain" aria-labelledby="pair-title">
      <h2 id="pair-title" className="title">
        {couple.bride} &amp; {couple.groom}
      </h2>
      <p>Two families become one, and we would love to have you with us when they do.</p>
      <PaperStage photo={media.photo} alt={`${couple.bride} and ${couple.groom}`} />
    </section>
  );
}

export function Countdown() {
  const [left, setLeft] = useState(() => timeLeft(wedding.start));
  useEffect(() => {
    const id = setInterval(() => setLeft(timeLeft(wedding.start)), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="countdown grain" aria-labelledby="count-title">
      <IvoryBranch className="branch left" />
      <IvoryBranch className="branch right" />
      <h2 id="count-title" className="title">{left.done ? 'Just married' : 'Counting the days'}</h2>
      {!left.done && (
        <dl>
          {['days', 'hours', 'minutes', 'seconds'].map((unit) => (
            <div key={unit}>
              <dt>{unit}</dt>
              <dd>{String(left[unit]).padStart(2, '0')}</dd>
            </div>
          ))}
        </dl>
      )}
      <IvoryHills className="hills" />
    </section>
  );
}

export function Rsvp() {
  const message = `Hello ${contact.name}, we will be happy to attend the wedding of ${couple.bride} and ${couple.groom}.`;
  return (
    <footer>
      <div className="rsvp royal grain">
        <Bells className="bells left" />
        <Bells className="bells right" />
        <Flourish className="flourish bl" />
        <Flourish className="flourish br" />
        <div className="panel wide">
          <ArchTop />
          <div className="panel-body">
            <h2 className="title">Will you join us?</h2>
            <p>Your presence and blessings mean the world to our families.</p>
            <a className="btn" href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
              Reply on WhatsApp
            </a>
            <p className="sharing">Sharing the happiness</p>
            <p className="script-name">{contact.name}</p>
            {contact.phones.map((phone) => (
              <p key={phone}>
                <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
              </p>
            ))}
          </div>
        </div>
      </div>
      <GoldenFinale />
    </footer>
  );
}
