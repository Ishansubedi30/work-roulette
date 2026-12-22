// lo-fi beats, synthesised live so the file needs no audio assets
let bus, hissBuf, timer, next = 0, step = 0;
const CHORDS = [[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]], hz = m => 440 * 2 ** ((m - 69) / 12);
function env(src, t, len, vol, attack = .02) {
  const g = audio.createGain();
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  src.connect(g).connect(bus); src.start(t); src.stop(t + len + .05);
}
function tone(f, t, len, vol, type = 'triangle', to) {
  const o = audio.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  o.detune.value = Math.random() * 10 - 5; env(o, t, len, vol);
}
function hiss(t, len, vol, freq) {
  const src = audio.createBufferSource(), f = audio.createBiquadFilter();
  src.buffer = hissBuf; f.type = 'bandpass'; f.frequency.value = freq; src.connect(f);
  const g = audio.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  f.connect(g).connect(bus); src.start(t); src.stop(t + len);
}
function schedule() {
  const eighth = 60 / 72 / 2;
  next = Math.max(next, audio.currentTime);
  while (next < audio.currentTime + 1.5) {   // long lookahead survives background tabs
    const i = step % 8, chord = CHORDS[(step >> 3) % 4], t = next + (i % 2 ? eighth * .16 : 0);
    if (!i) chord.forEach((n, k) => tone(hz(n), t + k * .035, 3.2, .07));
    if (i === 0 || i === 5) { tone(130, t, .25, .35, 'sine', 45); tone(hz(chord[0] - 12), t, .9, .14, 'sine'); }
    if (i === 2 || i === 6) hiss(t, .16, .16, 1900);
    hiss(t, .04, .045, 8000);
    if (Math.random() < .2) tone(hz(chord[Math.random() * 4 | 0] + 12), t, .7, .045, 'sine');
    for (let k = 0; k < 3; k++) hiss(t + Math.random() * eighth, .008, .08, 3000);   // vinyl crackle
    next += eighth; step++;
  }
}
function startMusic() {
  if (!S.music || timer) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    hissBuf = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    hissBuf.getChannelData(0).forEach((_, i, d) => d[i] = Math.random() * 2 - 1);
    bus = audio.createBiquadFilter(); bus.type = 'lowpass'; bus.frequency.value = 3200;
    bus.out = audio.createGain(); bus.out.gain.value = S.vol; bus.connect(bus.out).connect(audio.destination);
    next = audio.currentTime + .1; timer = setInterval(schedule, 200); schedule(); render();
  } catch {}
}
function stopMusic() { clearInterval(timer); timer = null; bus?.out.disconnect(); }
// browsers only allow audio after a tap or key press
['pointerdown', 'keydown'].forEach(e => addEventListener(e, ev => { if (!ev.target.closest?.('#music')) startMusic(); }));
