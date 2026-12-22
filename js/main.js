$('add').onsubmit = e => {
  e.preventDefault();
  const name = $('task').value.trim();
  if (!name) return;
  S.tasks.push({id: Date.now() + Math.random(), name, min: Math.round(+$('mins').value) || 60, color: [...COLORS].sort((a, b) => S.tasks.filter(t => t.color === a).length - S.tasks.filter(t => t.color === b).length)[0], done: false});
  e.target.reset(); $('task').focus(); save(); render();
};

$('shoot').onclick = () => {
  const t = open();
  if (!t.length || spinning || S.active) return;
  // ask only once: a dismissed prompt leaves the permission at 'default'
  try { if (Notification.permission === 'default' && !S.asked) { S.asked = true; save(); Notification.requestPermission(); } } catch {}
  const pool = t.length > 1 ? t.filter(x => x.id !== S.skip) : t;
  const pick = pool[Math.floor(Math.random() * pool.length)], list = lineup(pick.id);
  act('pick', list, list.indexOf(pick), () => {
    const total = pick.min * MIN + BUFFER;
    S.active = {id: pick.id, total, end: Date.now() + total};
    save();
  });
  $('msg').textContent = 'Taking aim…';
};

$('done').onclick = $('late').onclick = () => {
  if (spinning) return;
  const task = current();
  if (!S.active.failed && S.active.paused == null) S.active.paused = left();   // stop the clock while the shot plays
  S.active.failed = false; $('fx').replaceChildren();
  act('kill', [task], 0, () => finish(true));
};
$('back').onclick = () => finish(false);
$('more').onclick = () => {
  const total = 10 * MIN;
  Object.assign(S.active, {failed: false, paused: null, total, end: Date.now() + total});
  $('fx').replaceChildren(); save(); render();
};
$('pause').onclick = () => {
  const a = S.active;
  if (a.paused != null) { a.end = Date.now() + a.paused; a.paused = null; }
  else { a.paused = left(); a.pauseUsed = true; }
  save(); render();
};
$('clear').onclick = () => remove(S.tasks.filter(t => t.done));
$('undo').onclick = () => { removed.forEach(([i, t]) => S.tasks.splice(i, 0, t)); removed = []; $('toast').hidden = true; save(); render(); };
$('music').onclick = () => {
  if (S.music && !timer) startMusic();
  else { S.music = !S.music; S.music ? startMusic() : stopMusic(); }
  save(); render();
};
$('vol').oninput = e => { S.vol = +e.target.value; if (bus) bus.out.gain.value = S.vol; save(); };
addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,button')) return;
  const running = S.active && !S.active.failed;
  if (e.code === 'Space') { e.preventDefault(); $(running ? 'pause' : 'shoot').click(); }
  if (e.key.toLowerCase() === 'd' && S.active) $('done').click();
});
$('mute').onclick = () => { S.mute = !S.mute; save(); render(); };

if (S.active && !current()) S.active = null;
render();
setInterval(tick, 250);
