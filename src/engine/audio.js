// Tiny drum-machine for rhythm chants (Web Audio, no samples needed).

let ctx = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function kick(time) {
  const c = getCtx();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.frequency.setValueAtTime(140, time);
  osc.frequency.exponentialRampToValueAtTime(45, time + 0.12);
  gain.gain.setValueAtTime(0.6, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
  osc.connect(gain).connect(c.destination);
  osc.start(time);
  osc.stop(time + 0.3);
}

function hat(time) {
  const c = getCtx();
  const buffer = c.createBuffer(1, c.sampleRate * 0.05, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.3;
  const src = c.createBufferSource();
  src.buffer = buffer;
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 7000;
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.18, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
  src.connect(hp).connect(gain).connect(c.destination);
  src.start(time);
}

// Starts a 4/4 beat. Returns a stop() function. onBeat(beatIndex) fires each beat.
export function startBeat(bpm = 95, onBeat) {
  const c = getCtx();
  const interval = 60 / bpm;
  let beat = 0;
  let nextTime = c.currentTime + 0.1;
  let running = true;

  const tick = () => {
    if (!running) return;
    while (nextTime < c.currentTime + 0.25) {
      if (beat % 2 === 0) kick(nextTime);
      hat(nextTime);
      if (onBeat) {
        const b = beat;
        const delay = Math.max(0, (nextTime - c.currentTime) * 1000);
        setTimeout(() => running && onBeat(b), delay);
      }
      nextTime += interval;
      beat += 1;
    }
    timer = setTimeout(tick, 60);
  };
  let timer = setTimeout(tick, 0);

  return () => { running = false; clearTimeout(timer); };
}

export function rewardChime() {
  try {
    const c = getCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const t = c.currentTime + i * 0.09;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  } catch { /* audio optional */ }
}
