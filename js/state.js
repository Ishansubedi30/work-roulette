const $ = id => document.getElementById(id);
const FAST = /[?&#]fast/.test(location.href);   // test mode: 1 minute = 1 second
const MIN = FAST ? 1000 : 60000, BUFFER = 5 * MIN, KEY = 'work-roulette' + (FAST ? '-fast' : '');
const COLORS = ['#b8442c','#4f7a8c','#6f8f4a','#8a5a9a','#c9822e','#3f6f5f','#a34a5e','#5b5f97'];
let S = {tasks: [], active: null, mute: false, music: true, vol: .5, skip: null}, spinning = false, anim = null, lastBang = 0, audio;

try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && Array.isArray(v.tasks)) S = {...S, ...v}; } catch {}
// a new day starts with a clean board: drop tasks finished on earlier days
S.tasks = S.tasks.filter(t => !(t.done && t.doneAt && new Date(t.doneAt).toDateString() !== new Date().toDateString()));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const open = () => S.tasks.filter(t => !t.done);
const current = () => S.active && S.tasks.find(t => t.id === S.active.id);
const left = () => S.active.paused ?? S.active.end - Date.now();
