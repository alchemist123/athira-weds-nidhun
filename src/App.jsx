import { useEffect, useRef, useState } from 'react';
import Textures from './art/Textures.jsx';
import Doors from './sections/Doors.jsx';
import Hero from './sections/Hero.jsx';
import Invitation from './sections/Invitation.jsx';
import { Haldi, Wedding } from './sections/Events.jsx';
import { TwoOfThem, Countdown, Rsvp } from './sections/Closing.jsx';
import { createMusic } from './music.js';
import { media } from './wedding.js';
import { useReveal } from './motion.js';

export default function App() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const music = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? '' : 'hidden';
    if (!open) window.scrollTo(0, 0);
  }, [open]);

  useEffect(() => () => music.current?.pause(), []);
  useReveal(open);

  async function setMusic(on) {
    music.current ??= createMusic(media.music);
    try {
      if (on) await music.current.play();
      else music.current.pause();
      setPlaying(on);
    } catch {
      setPlaying(false); // the browser blocked audio; the button stays on "Play music"
    }
  }

  return (
    <>
      <Textures />
      <Doors
        open={open}
        onOpen={() => {
          setOpen(true);
          setMusic(true);
        }}
      />
      {open && (
        <div className="petals" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 1.7}s`, animationDuration: `${13 + (i % 5) * 2}s` }} />
          ))}
        </div>
      )}
      <main className={open ? 'opened' : ''} inert={!open}>
        <Hero />
        <Invitation />
        <Haldi />
        <Wedding />
        <TwoOfThem />
        <Countdown />
        <Rsvp />
      </main>
      {open && (
        <button type="button" className="music" aria-pressed={playing} onClick={() => setMusic(!playing)}>
          {playing ? 'Pause music' : 'Play music'}
        </button>
      )}
    </>
  );
}
