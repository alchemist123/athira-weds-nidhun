import { useEffect } from 'react';

// Things that soak into the page as the guest reaches them.
const REVEAL = [
  '.carved > .crown', '.carved-body > *', '.carved-base',
  '.haldi > :not(.haldi-lotus, .garlands)',
  '.ceremony > :not(.bells, .flourish, .places)', '.panel',
  '.pair > .title', '.pair > p',
  '.countdown > .title', '.countdown dl',
].join(',');

// Scenes whose own layers animate once they are on screen (see styles.css).
const SCENES = '.stage, .finale, .haldi, .countdown, .ceremony, .rsvp';

export function useReveal(active) {
  useEffect(() => {
    if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timers = [];
    const items = [...document.querySelectorAll(REVEAL)];
    const scenes = [...document.querySelectorAll(SCENES)];

    const soak = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach(({ target }, i) => {
            soak.unobserve(target);
            target.style.transitionDelay = `${i * 110}ms`;
            target.classList.add('seen');
            // drop the classes afterwards so each element's own filters apply again
            timers.push(
              setTimeout(() => {
                target.classList.remove('reveal', 'seen');
                target.style.transitionDelay = '';
              }, 1500 + i * 110)
            );
          });
      },
      { threshold: 0.1 }
    );

    const play = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach(({ target }) => {
            play.unobserve(target);
            target.classList.remove('waiting');
            target.classList.add('play');
          });
      },
      { threshold: 0.18 }
    );

    items.forEach((el) => {
      el.classList.add('reveal');
      soak.observe(el);
    });
    scenes.forEach((el) => {
      el.classList.add('waiting');
      play.observe(el);
    });

    return () => {
      soak.disconnect();
      play.disconnect();
      timers.forEach(clearTimeout);
      items.forEach((el) => el.classList.remove('reveal', 'seen'));
      scenes.forEach((el) => el.classList.remove('waiting', 'play'));
    };
  }, [active]);
}
