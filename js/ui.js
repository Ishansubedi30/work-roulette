// play a gun animation, then run the next step
function act(type, list, i, then) {
  anim = {type, list, i, start: performance.now()}; spinning = true; render();
  $('shoot').disabled = $('done').disabled = $('pause').disabled = $('late').disabled = true;
  setTimeout(() => {
    sound(0, .35, true); burst(250, 233, '#e8dccb', 14, 70, 25);
    const x = spot(i, list.length);
    if (type === 'kill') { burst(x, 320, '#d9a066', 22, 160, 40); burst(x, 230, '#ffd76a', 18, 190, 110); }
  }, type === 'kill' ? 200 : 2600);
  if (type === 'kill') anim.start -= 2400;
  setTimeout(() => { anim = null; spinning = false; $('done').disabled = $('late').disabled = false; then(); render(); }, type === 'kill' ? 1400 : 3800);
}

function render() {
  const view = !S.active ? 'idle' : S.active.failed ? 'fail' : 'run', todo = open().length;
  ['idle','run','fail'].forEach(v => $(v).classList.toggle('on', v === view));
  $('stage').classList.toggle('aim', view === 'fail');
  $('count').textContent = 'Today’s tasks';
  $('mute').textContent = S.mute ? 'Effects off' : 'Effects on';
  $('music').textContent = !S.music ? 'Music off' : timer ? 'Music on' : 'Play music';
  $('vol').value = S.vol;
  const won = S.tasks.filter(t => t.done);
  $('stats').textContent = `${won.length} of ${S.tasks.length} done, ${won.reduce((a, t) => a + t.min, 0)} task minutes cleared`;
  $('dayBar').style.width = (S.tasks.length ? won.length / S.tasks.length * 100 : 0) + '%';
  $('clear').disabled = !won.length || spinning;
  $('list').replaceChildren(...S.tasks.map(t => {
    const li = document.createElement('li'), live = S.active?.id === t.id;
    li.className = (t.done ? 'done' : live ? 'live' : '') + (Date.now() - t.id < 400 ? ' new' : '');
    li.innerHTML = '<i></i><span></span><small></small><button aria-label="Remove task">✕</button>';
    li.children[0].style.background = t.color;
    li.children[1].textContent = t.name;
    li.children[2].textContent = t.min + ' min' + (t.misses ? `, missed ${t.misses}×` : '');
    li.children[3].disabled = live || spinning;
    li.children[3].onclick = () => { remove([t]); };
    return li;
  }));
  if (!spinning) {
    $('shoot').disabled = !todo;
    $('msg').textContent = todo > 1 ? `${todo} outlaws in town. Your gun picks one.` : todo ? 'One outlaw left. Finish him.' : S.tasks.length ? 'Town is clear. Every task is done!' : 'Add a task to call out an outlaw.';
  }
  if (view === 'run') {
    $('runName').textContent = current().name;
    $('pause').textContent = S.active.paused != null ? 'Resume' : S.active.pauseUsed ? 'Pause used' : 'Pause once';
    $('pause').disabled = S.active.pauseUsed && S.active.paused == null;
  }
  if (view === 'fail') $('failName').textContent = current().name;
  tick();
}

let removed = [], hideToast;
function remove(items) {
  if (!items.length) return;
  removed = items.map(t => [S.tasks.indexOf(t), t]);
  S.tasks = S.tasks.filter(t => !items.includes(t)); save(); render();
  $('toastMsg').textContent = items.length > 1 ? `${items.length} tasks removed` : 'Task removed';
  $('toast').hidden = false; clearTimeout(hideToast); hideToast = setTimeout(() => $('toast').hidden = true, 6000);
}

function tick() {
  if (anim) return;
  if (!S.active || S.active.failed) { document.title = S.active ? 'Time’s up!' : 'Work Roulette'; return; }
  const ms = left();
  if (ms <= 0) return fail();
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), pad = x => String(x).padStart(2, '0');
  const text = (h ? h + ':' : '') + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
  const buffer = ms <= BUFFER;
  $('clock').textContent = text; document.title = text + ' – Work Roulette';
  $('phase').textContent = S.active.paused != null ? 'Paused' : buffer ? 'Buffer time, wrap it up' : 'Focus time';
  $('run').classList.toggle('buffer', buffer);
  $('arc').style.width = ms / S.active.total * 100 + '%';
}

function fail() {
  S.active.failed = true; current().misses = (current().misses || 0) + 1;
  save(); render();
  try { if (Notification.permission === 'granted') new Notification('Time’s up!', {body: current().name}); } catch {}
  for (let i = 0; i < 6; i++) setTimeout(bang, 900 + i * 380);
}

function bang() {
  if (!S.active?.failed) return;
  lastBang = performance.now(); sound(0, .3, true);
  const x = 8 + Math.random() * 84, y = 8 + Math.random() * 84;
  let cracks = '';
  for (let i = 0; i < 11; i++) {
    const a = i * .57 + Math.random() * .3, r = 40 + Math.random() * 65;
    cracks += `M0 0L${Math.cos(a) * r / 2} ${Math.sin(a) * r / 2 + 6}L${Math.cos(a) * r} ${Math.sin(a) * r}`;
  }
  $('fx').insertAdjacentHTML('beforeend', `<svg class="hole" style="left:${x}%;top:${y}%" viewBox="-110 -110 220 220"><path d="${cracks}" fill="none" stroke="#eef6ff" stroke-width="1.5" opacity=".8"/><circle r="19" fill="#05040a" stroke="#8d88a8" stroke-width="5"/></svg>`);
  for (const [el, c] of [[$('fx'), 'flash'], [document.querySelector('main'), 'shake']]) {
    el.classList.remove(c); void el.offsetWidth; el.classList.add(c);
  }
}

function finish(done) {
  S.skip = done ? null : S.active.id;
  if (done) { current().done = true; current().doneAt = Date.now(); [523, 659, 784].forEach((f, i) => setTimeout(() => sound(f, .25), i * 110)); }
  S.active = null; $('fx').replaceChildren(); save(); render();
}
