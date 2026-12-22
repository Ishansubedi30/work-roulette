const C = $('game').getContext('2d');
const box = (color, x, y, w, ht) => { C.fillStyle = color; C.fillRect(x, y, w, ht); };
const dot = (color, x, y, r) => { C.fillStyle = color; C.beginPath(); C.arc(x, y, r, 0, 7); C.fill(); };
const poly = (color, ...p) => { C.fillStyle = color; C.beginPath(); p.forEach((v, i) => i % 2 || C[i ? 'lineTo' : 'moveTo'](v, p[i + 1])); C.fill(); };
const line = (color, w, ...p) => { C.strokeStyle = color; C.lineWidth = w; C.lineCap = C.lineJoin = 'round'; C.beginPath(); p.forEach((v, i) => i % 2 || C[i ? 'lineTo' : 'moveTo'](v, p[i + 1])); C.stroke(); };

function lineup(id) {
  const t = open(), i = Math.max(0, t.findIndex(x => x.id === id));
  const from = Math.max(0, Math.min(i - 2, t.length - 5));
  return t.slice(from, from + 5);
}
const spot = (i, n) => n === 1 ? 500 : 280 + i * 310 / (n - 1);

function man(x, y, s, o) {
  C.fillStyle = '#0005'; C.beginPath(); C.ellipse(x, y, 34 * s, 6 * s, 0, 0, 7); C.fill();
  C.save(); C.translate(x, y); C.scale(s * (o.flip ? -1 : 1), s);
  C.rotate(-(o.fall || 0) * 1.5);
  const b = Math.sin(performance.now() / 350 + x) * 1.2;
  line('#2d3553', 13, -8, -55, -15, -8); line('#2d3553', 13, 8, -55, 15, -8);
  box('#2a150c', -24, -12, 18, 12); box('#2a150c', 9, -12, 20, 12);
  C.translate(0, b);
  poly(o.shirt, -22, -102, 22, -102, 17, -52, -17, -52);
  poly('#4a2a1b', -22, -102, -7, -102, -10, -54, -18, -54); poly('#4a2a1b', 22, -102, 7, -102, 10, -54, 18, -54);
  box('#2a150c', -18, -58, 36, 7); box('#e0a63a', -5, -59, 10, 9); box('#4a2a1b', 16, -56, 10, 22); dot('#e0a63a', -23, -4, 3); dot('#e0a63a', 9, -4, 3);
  if (!o.outlaw) poly('#ffd76a', -14, -92, -11, -85, -4, -85, -10, -81, -8, -74, -14, -78, -20, -74, -18, -81, -24, -85, -17, -85);
  line(o.shirt, 10, -18, -96, -29, -76, -24, -58);
  dot('#e8b285', 0, -118, 17);
  if (o.outlaw) poly('#1f1a2b', -17, -116, 17, -116, 0, -94);
  else { line('#5a3018', 4, -2, -109, 8, -112, 16, -108); poly('#c2482c', -12, -103, 12, -103, 0, -90); }
  dot('#c98f66', 15, -116, 4); if ((performance.now() + x * 17) % 3600 < 130) line('#1c100b', 2, 4, -122, 10, -122); else { dot('#fff', 7, -122, 3.5); dot('#1c100b', 8, -122, 2.3); } line('#1c100b', 2.5, 2, -128, 13, -126);
  C.save(); if (o.hat) { C.translate(-o.hat * 50, -Math.sin(o.hat * 3) * 70); C.rotate(-o.hat * 4); }
  const hat = o.outlaw ? '#2b2230' : '#9a6234';
  poly(hat, -34, -132, 34, -132, 22, -126, -22, -126); poly(hat, -18, -130, -13, -153, 0, -147, 13, -153, 18, -130);
  box('#e0a63a', -17, -137, 34, 4); C.restore();
  C.translate(14, -95); C.rotate(o.aim ?? 1.45);
  line(o.shirt, 11, 0, 0, 20, 4, 36, 0); dot('#e8b285', 38, 0, 6);
  box('#555a66', 38, -7, 30, 6); box('#3a2117', 36, -3, 7, 11); dot('#777d8a', 46, -3, 5);
  if (o.flash) poly('#ffe27a', 68, -4, 98, -18, 88, -5, 106, 1, 87, 3, 94, 14);
  C.restore();
}

let parts = [];
function burst(x, y, color, n, speed, up) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (let i = 0; i < n; i++) parts.push({x, y, color, vx: (Math.random() - .5) * speed, vy: (Math.random() - .5) * speed - up, born: performance.now(), r: 2 + Math.random() * 5});
}
function drawParts(now) {
  parts = parts.filter(p => now - p.born < 900);
  for (const p of parts) { const a = Math.max(0, (now - p.born) / 1000); C.globalAlpha = Math.max(0, 1 - a / .9); dot(p.color, p.x + p.vx * a, p.y + p.vy * a + 120 * a * a, p.r); }
  C.globalAlpha = 1;
}
function scene(now) {
  C.setTransform(2, 0, 0, 2, 0, 0);
  const sky = C.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#35245c'); sky.addColorStop(.55, '#d9573f'); sky.addColorStop(1, '#ffc46b');
  box(sky, 0, 0, 640, 400);
  dot('#ffe9a8', 330, 190, 55);
  for (let i = 0; i < 3; i++) { const x = (now / 90 + i * 260) % 800 - 80; [0, 25, 50].forEach(d => dot('#ffd9b055', x + d, 45 + i * 25, d === 25 ? 20 : 14)); }
  poly('#8b3f47', 0, 260, 40, 170, 110, 170, 150, 260); poly('#a04c45', 190, 260, 230, 200, 290, 200, 310, 230, 360, 260);
  [[0, 120, '#5a3022'], [520, 130, '#4a281e'], [420, 90, '#6b3a27']].forEach(([x, w, c], i) => {
    box(c, x, 150 + i * 15, w, 140); box('#3a2117', x - 4, 150 + i * 15, w + 8, 12); box('#3a2117', x - 4, 220, w + 8, 8);
    box('#ffc46b', x + 15, 180 + i * 10, 22, 26); box('#ffc46b', x + w - 37, 180 + i * 10, 22, 26); box('#2a150c', x + w / 2 - 15, 235, 30, 55);
  });
  C.font = '16px Rye, serif'; C.textAlign = 'center'; C.fillStyle = '#f4dfb2'; C.fillText('SALOON', 60, 172);
  box('#c9854a', 0, 285, 640, 115);
  for (let i = 0; i < 24; i++) box('#a5683a', i * 97 % 640, 295 + i * 37 % 100, 18, 3);
  for (let i = 0; i < 28; i++) { C.globalAlpha = .25 + .25 * Math.sin(now / 600 + i); dot('#fff3c4', i * 137 % 640, i * 53 % 95, 1); } C.globalAlpha = 1;
  C.save(); C.translate((now / 14) % 760 - 60, 375 - Math.abs(Math.sin(now / 260)) * 18); C.rotate(now / 160);
  for (let i = 0; i < 6; i++) { C.rotate(1.05); C.strokeStyle = '#6b3f1f'; C.lineWidth = 1.5; C.beginPath(); C.ellipse(0, 0, 16, 7, 0, 0, 7); C.stroke(); }
  C.restore();

  if (S.active?.failed) {
    const kick = Math.max(0, 1 - (now - lastBang) / 180);
    box('#1f100baa', 0, 0, 640, 400);
    man(320, 590 + kick * 14, 3.4, {outlaw: true, shirt: current().color, aim: 1.3});
    dot('#8d909c', 320, 300, 58 + kick * 8); dot('#0d0806', 320, 300, 34); dot('#e8b285', 320, 372, 30);
    if (kick > .3) { dot('#ffe27acc', 320, 300, 80 * kick); dot('#fff', 320, 300, 30 * kick); }
    return;
  }
  const t = anim ? anim.list : S.active ? [current()] : lineup();
  const p = anim ? now - anim.start : 0;
  const at = i => spot(i, t.length);
  let target = anim ? anim.i : S.active ? 0 : null;
  if (anim?.type === 'pick' && p < 2200) target = Math.floor(p / (90 + p / 12)) % t.length;
  const fire = anim && p > 2600 && p < 2780;
  const aim = target == null ? null : Math.atan2(12, at(target) - 150);
  man(140, 350, 1.25, {shirt: '#3d6b8c', aim, flash: fire});
  if (fire) line('#fff3c4', 3, 245, 233, at(anim.i) - 15, 245);
  const hit = anim && p > 2700 ? Math.min(1, (p - 2700) / 800) : 0;
  const tense = S.active && !anim ? Math.max(0, 1 - left() / S.active.total) : 0;
  t.forEach((task, i) => {
    const mine = anim && i === anim.i, x = at(i);
    man(x, 340, 1, {outlaw: true, flip: true, shirt: task.color, hat: mine ? hit : 0, fall: mine && anim.type === 'kill' ? hit : 0, aim: 1.45 - tense * 1.3});
    const name = task.name.length > 11 ? task.name.slice(0, 10) + '…' : task.name;
    const y = i % 2 && t.length > 3 ? 383 : 362;
    box(i === target ? '#e0a63a' : '#f4dfb2', x - 40, y - 13, 80, 19);
    C.font = '800 11px Figtree, sans-serif'; C.fillStyle = '#2a150c'; C.fillText(name, x, y);
    if (i === target) poly('#fff3c4', x - 9, 160, x + 9, 160, x, 174 + Math.sin(now / 150) * 4);
  });
  drawParts(now);
}
(function loop(now) { scene(now || performance.now()); requestAnimationFrame(loop); })();
