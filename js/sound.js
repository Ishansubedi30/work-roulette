function sound(freq, len, noise) {
  if (S.mute) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    const t = audio.currentTime, g = audio.createGain();
    g.gain.setValueAtTime(noise ? .5 : .1, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    g.connect(audio.destination);
    let src;
    if (noise) {
      const b = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate);
      b.getChannelData(0).forEach((_, i, d) => d[i] = Math.random() * 2 - 1);
      src = audio.createBufferSource(); src.buffer = b;
    } else { src = audio.createOscillator(); src.frequency.value = freq; }
    if (noise) { const f = audio.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800; src.connect(f).connect(g); } else src.connect(g);
    src.start(); src.stop(t + len);
  } catch {}
}
