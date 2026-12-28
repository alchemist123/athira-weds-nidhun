// Background music. Plays media.music if set, otherwise a soft synthesised
// tanpura drone with a slow melody in raga Mohanam (no audio file needed).
export function createMusic(src) {
  if (src) {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.5;
    return { play: () => audio.play(), pause: () => audio.pause() };
  }

  let ctx;
  let timer;
  let next = 0;
  let step = 0;
  const SA = 261.63;
  // Mohanam: Sa Ri2 Ga3 Pa Dha2 Sa'
  const scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2];
  const phrase = [2, 3, 4, 3, 2, 1, 0, 1, 2, 2, 3, 4, 5, 4, 3, 2, 4, 3, 2, 1, 2, 1, 0, 0];

  function note(freq, at, length, gain, type) {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(gain, at + 0.08);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(amp).connect(ctx.destination);
    osc.start(at);
    osc.stop(at + length + 0.05);
  }

  function schedule() {
    while (next < ctx.currentTime + 1) {
      note(SA * scale[phrase[step % phrase.length]], next, 1.5, 0.09, 'sine');
      note(SA * scale[phrase[step % phrase.length]] * 2, next, 0.9, 0.012, 'triangle');
      if (step % 2 === 0) note((step % 8 === 0 ? SA * 0.75 : SA / 2), next, 2.6, 0.045, 'triangle');
      next += 0.72;
      step += 1;
    }
  }

  return {
    async play() {
      ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();
      next = ctx.currentTime + 0.1;
      clearInterval(timer);
      timer = setInterval(schedule, 250);
    },
    pause() {
      clearInterval(timer);
      ctx?.suspend();
    },
  };
}
