/* SKAUPINGO engine: game state, live sync, sheets, springs, particles, sound, and the style (theme) system. */
(() => {
'use strict';
const V = window.SKP_V || '3';
const $ = i => document.getElementById(i);
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const now = () => Date.now() + (window.SKP_OFFSET || 0);
const START_TONIGHT = Date.UTC(2026, 11, 31, 22, 30), NEWYEAR = Date.UTC(2027, 0, 1);
const BROKERS = window.SKP_BROKERS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const HINTS = ['', 'Pólitík', 'Lag', 'Skandall', '', '', '', ''];
const CHEAT = window.SKP_WORDS || [];
const LINES = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) for (const [a, b] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const R = r + a * 3, C = c + b * 3; if (R < 5 && C >= 0 && C < 5) LINES.push([0, 1, 2, 3].map(i => (r + a * i) * 5 + c + b * i)); }
const clock = t => new Date(t).toISOString().slice(11, 16); // Iceland is on UTC all year
const rnd = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
const mem = {}, store = { get(k) { try { const v = localStorage.getItem('skp:' + k); return v ? JSON.parse(v) : mem[k]; } catch { return mem[k]; } }, set(k, v) { mem[k] = v; try { localStorage.setItem('skp:' + k, JSON.stringify(v)); } catch {} }, del(k) { delete mem[k]; try { localStorage.removeItem('skp:' + k); } catch {} } };

/* ---------- motion: real springs, played by the browser ---------- */
const springs = new Map(), hasLinear = CSS.supports?.('transition-timing-function', 'linear(0,1)');
function springCurve(k, c, m) { // stiffness, damping, mass -> {ms, css easing}
  const id = [k, c, m].join(); if (springs.has(id)) return springs.get(id);
  let x = 0, v = 0, t = 0; const dt = 1 / 240, pts = [0]; let still = 0;
  while (t < 2.5 && still < 20) { for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - c * v) / m * dt; x += v * dt; t += dt; } pts.push(x); still = Math.abs(x - 1) < .002 && Math.abs(v) < .02 ? still + 4 : 0; }
  const s = { ms: Math.round(t * 1000), ease: hasLinear ? 'linear(' + pts.map(p => +p.toFixed(4)).join(',') + ',1)' : 'cubic-bezier(.3,1.5,.6,1)' }; springs.set(id, s); return s;
}
/* spring(el, keyframes, {stiffness,damping,mass,delay,keep}) -> Animation. Keyframes as in element.animate. */
function spring(e, frames, o = {}) {
  const s = springCurve(o.stiffness ?? 420, o.damping ?? 22, o.mass ?? 1);
  return e.animate(frames, { duration: calm ? 1 : s.ms, easing: calm ? 'linear' : s.ease, delay: calm ? 0 : o.delay || 0, fill: o.keep ? 'both' : 'backwards' });
}
const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));

/* press feedback on every button: down at once, up on a spring */
const pressed = new Map();
addEventListener('pointerdown', e => { const b = e.target.closest?.('button'); if (!b || b.disabled) return; pressed.set(e.pointerId, b); const cell = b.classList.contains('c'); b.classList.add('pressing'); if (!calm) { b._p?.cancel(); b._p = b.animate([{ transform: 'none' }, { transform: `scale(${cell ? .93 : .955})` }], { duration: 90, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }); } }, { passive: true });
const release = e => { const b = pressed.get(e.pointerId); pressed.delete(e.pointerId); if (!b) return; b.classList.remove('pressing'); if (calm) return; const from = getComputedStyle(b).transform; b._p?.cancel(); b._p = spring(b, [{ transform: from === 'none' ? 'scale(.96)' : from }, { transform: 'none' }], { stiffness: 520, damping: 17 }); };
addEventListener('pointerup', release, { passive: true }); addEventListener('pointercancel', release, { passive: true });

/* haptics: vibration on Android, the native switch tick on iPhone */
function haptic(ms = 12) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch {} } else try { $('hap').click(); } catch {} }

/* ---------- sound ---------- */
let ac, mute = store.get('mute') || false;
['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(n => addEventListener(n, () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch {} }, { passive: true, capture: true }));
const live = () => !mute && ac && ac.state === 'running';
const sfx = {
  /* tone({f, to, t, vol, type, at}) */
  tone({ f = 440, to, t = .16, vol = .12, type = 'sine', at = 0 } = {}) { if (!live()) return; const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + t); g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(vol, s + .006); g.gain.exponentialRampToValueAtTime(.0008, s + t); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + t + .03); },
  /* noise({t, vol, f, q, type, at, to}) filtered noise: thumps, paper, fizz, bangs */
  noise({ t = .12, vol = .2, f = 900, to, q = .8, type = 'lowpass', at = 0 } = {}) { if (!live()) return; const n = Math.max(1, ac.sampleRate * t | 0), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(), w = ac.currentTime + at; s.buffer = b; l.type = type; l.frequency.setValueAtTime(f, w); if (to) l.frequency.exponentialRampToValueAtTime(to, w + t); l.Q.value = q; g.gain.value = vol; s.connect(l).connect(g).connect(ac.destination); s.start(w); },
  fanfare() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { sfx.tone({ f, t: .34, vol: .13, type: 'triangle', at: i * .12 }); sfx.tone({ f: f / 2, t: .3, vol: .06, type: 'square', at: i * .12 }); }); }
};

/* ---------- particles, one canvas above everything ---------- */
const cv = $('fx'), cx = cv.getContext('2d'); let parts = [], raf = 0, dpr = 1, last = 0;
function sizeFx() { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
addEventListener('resize', sizeFx); sizeFx();
const pick = a => a[Math.random() * a.length | 0];
function drawShape(p) { const s = p.s; cx.fillStyle = cx.strokeStyle = p.c; switch (p.k) {
  case 'dot': cx.beginPath(); cx.arc(0, 0, s, 0, 7); cx.fill(); break;
  case 'ring': cx.lineWidth = Math.max(1, s * .35); cx.beginPath(); cx.arc(0, 0, s, 0, 7); cx.stroke(); break;
  case 'star': case 'star4': { const n = p.k === 'star' ? 5 : 4, q = p.k === 'star' ? .45 : .3; cx.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? s * q : s, a = i * Math.PI / n - Math.PI / 2; cx.lineTo(r * Math.cos(a), r * Math.sin(a)); } cx.fill(); break; }
  case 'heart': cx.beginPath(); cx.moveTo(0, s * .9); cx.bezierCurveTo(-s * 1.5, -s * .2, -s * .6, -s * 1.2, 0, -s * .4); cx.bezierCurveTo(s * .6, -s * 1.2, s * 1.5, -s * .2, 0, s * .9); cx.fill(); break;
  case 'strip': cx.fillRect(-s * .35, -s, s * .7, s * 2); break;
  case 'curl': cx.lineWidth = Math.max(1.5, s * .3); cx.beginPath(); for (let i = 0; i <= 12; i++) cx.lineTo(Math.sin(i * .9) * s * .5, (i - 6) * s * .32); cx.stroke(); break;
  case 'line': cx.lineWidth = Math.max(1, s * .4); cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(-s * 1.6, 0); cx.lineTo(s * 1.6, 0); cx.stroke(); break;
  default: cx.fillRect(-s, -s, s * 2, s * 2); } }
function loop(t) { const dt = Math.min(.034, (t - last) / 1000 || .016); last = t; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => (p.wait > 0) || p.l > 0);
  for (const p of parts) { if (p.wait > 0) { p.wait -= dt; continue; } if (p.born) { p.born(); p.born = 0; } p.l -= dt / p.life; const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt; if (p.l <= 0) { p.end?.(p); continue; }
    cx.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr); cx.rotate(p.k === 'line' ? Math.atan2(p.vy, p.vx) : p.a); if (p.flip) cx.scale(1, Math.cos(p.a * 1.7) || .05); cx.globalAlpha = Math.min(1, p.l * (p.fade || 2.5)); drawShape(p); }
  cx.globalAlpha = 1; if (parts.length) raf = requestAnimationFrame(loop); else { raf = 0; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); } }
function add(p) { if (calm || parts.length > 900) return; parts.push(p); if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
const spread = (v, d) => Array.isArray(v) ? v[0] + Math.random() * (v[1] - v[0]) : v ?? d;
const fx = {
  /* centre of an element, in screen px */
  at(e) { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; },
  /* burst({x,y,n,colors,shapes,speed,size,life,gravity,drag,angle,arc,delay,flip}) ranges may be [min,max] */
  burst(o) { const n = o.n ?? 18; for (let i = 0; i < n; i++) { const arc = o.arc ?? Math.PI * 2, a = (o.angle ?? 0) - arc / 2 + (o.even ? i / n : Math.random()) * arc, v = spread(o.speed, 160 + Math.random() * 160); add({ x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.gravity ?? 420, drag: o.drag ?? 2.2, s: spread(o.size, 3 + Math.random() * 3), c: pick(o.colors || ['#fff']), k: pick(o.shapes || ['dot']), a: Math.random() * 6, w: spread(o.spin, (Math.random() - .5) * 12), l: 1, life: spread(o.life, .6 + Math.random() * .4), wait: o.delay || 0, flip: o.flip, fade: o.fade }); } },
  /* firework({x,y,colors,size}) : even ring of light streaks */
  firework(o) { const k = o.size ?? 1; for (const [n, v] of [[26, 300], [16, 185]]) fx.burst({ x: o.x, y: o.y, n, even: true, speed: [v * k * .94, v * k * 1.06], colors: o.colors, shapes: o.shapes || ['line'], size: [2.4 * k, 3.4 * k], gravity: 70, drag: 2.6, life: [.8, 1.2], delay: o.delay || 0, spin: 0 }); if (!o.quiet) setTimeout(() => sfx.noise({ t: .5, vol: .07, f: 500, to: 90 }), (o.delay || 0) * 1000); },
  /* rocket({x,y,tx,ty,colors}) flies, then calls done(x,y) or bursts */
  rocket(o) { const T = o.t ?? .55; add({ x: o.x, y: o.y, vx: (o.tx - o.x) / T, vy: (o.ty - o.y) / T, g: 0, drag: 0, s: o.size ?? 3, c: (o.colors || ['#fff'])[0], k: 'line', a: 0, w: 0, l: 1, life: T, wait: o.delay || 0, fade: 9, end: () => o.done ? o.done(o.tx, o.ty) : fx.firework({ x: o.tx, y: o.ty, colors: o.colors, size: o.power }) }); },
  /* confetti({colors,n,shapes}) falls across the whole screen */
  confetti(o = {}) { const n = o.n ?? 90; for (let i = 0; i < n; i++) add({ x: Math.random() * innerWidth, y: -20 - Math.random() * 120, vx: (Math.random() - .5) * 120, vy: 120 + Math.random() * 160, g: 90, drag: .7, s: spread(o.size, 4 + Math.random() * 4), c: pick(o.colors || ['#fff']), k: pick(o.shapes || ['strip', 'dot', 'curl']), a: Math.random() * 6, w: (Math.random() - .5) * 10, l: 1, life: 3 + Math.random() * 1.6, wait: Math.random() * (o.over ?? 1.4), flip: true, fade: 5 }); },
  /* shake(el, px) a short knock */
  shake(e, px = 5) { if (!calm) e.animate([0, 1, -.7, .45, -.25, .1, 0].map((k, i) => ({ transform: `translate(${k * px * (i % 2 ? .4 : 1)}px,${k * px}px)` })), { duration: 280, easing: 'ease-out' }); },
  clear() { parts = []; }
};
const hostFx = () => { const h = $('party').open ? $('party') : document.body; if (cv.parentNode !== h) h.append(cv); };

/* ---------- styles ---------- */
const STYLES = window.SKP_LIST || ['bylgja', 'sviss', 'stimpill', 'plakat', 'ios', 'midi', 'tafla', 'groovy', 'stjornur', 'flugeldar', 'sjonvarp'];
const themes = {}; let T = null; const waiting = {};
function register(t) { themes[t.id] = t; waiting[t.id]?.forEach(f => f[0](t)); delete waiting[t.id]; }
function load(id) { if (themes[id]) return Promise.resolve(themes[id]); return new Promise((ok, no) => { if (waiting[id]) return waiting[id].push([ok, no]); waiting[id] = [[ok, no]]; const fail = () => { const w = waiting[id]; delete waiting[id]; w?.forEach(f => f[1](id)); }; setTimeout(fail, 8000); document.head.append(el('script', { src: 't/' + id + '.js?v=' + V, onload: () => { if (!themes[id]) fail(); }, onerror: () => fail() })); }); }
/* steady random numbers per player and square: the same stamp sits the same way after a reload */
function randFor(seed, i) { let s = (seed ^ Math.imul(i + 7, 2654435761)) >>> 0; const a = []; return n => { while (a.length <= n) { s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 >>> 0; const v = (s ^ s >>> 13) >>> 0; a.push(v / 4294967296); } return a[n]; }; }
/* every font family is linked once, in one stylesheet (index.html), so text never blinks when another style loads */
const allFonts = $('fonts')?.href || '';
function dress(t) { if (!document.getElementById('css-' + t.id)) { if (t.fonts && !allFonts) document.head.append(el('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?' + t.fonts + '&display=swap' })); document.head.append(el('style', { id: 'css-' + t.id, textContent: t.css })); } }
/* The whole screen is the top card of a deck. To change style we leave a copy (the ghost) on top,
   dress the real screen underneath in the next style, and let the copy be dragged or thrown away. */
let switching = 0;
const stage = $('stage'), layer = $('layer');
/* iOS 26 Safari ignores theme-color and colours its bars from a fixed element at the screen edge, sampled once per element: so a fresh pair of strips for every style */
const EDGE = { bylgja: ['#8a0f26', '#8a0f26'], sviss: ['#f7f9fa', '#f7f9fa'], stimpill: ['#12261d', '#0c1e17'], plakat: ['#e86621', '#e25f21'], ios: ['#f2f2f7', '#f9f9fb'], midi: ['#23211f', '#22201e'], tafla: ['#531426', '#470f1e'], groovy: ['#f8a548', '#f8a548'], stjornur: ['#f78fbd', '#f68ebc'], flugeldar: ['#221965', '#2f348e'], sjonvarp: ['#7d2418', '#371812'] };
function tint() { const id = stage.dataset.t, c = EDGE[id] || [document.body.style.backgroundColor, document.body.style.backgroundColor]; document.querySelectorAll('.tint').forEach(n => n.remove()); document.documentElement.style.backgroundColor = document.body.style.backgroundColor = c[1]; document.querySelector('meta[name=theme-color]').content = c[0]; if (CSS.supports('-webkit-touch-callout', 'none') || window.SKP_TINT) c.forEach((k, i) => document.body.append(el('div', { className: 'tint', ariaHidden: 'true', style: (i ? 'bottom' : 'top') + ':-7px;background-color:' + k }))); }
document.querySelectorAll('dialog').forEach(d => d.addEventListener('close', () => setTimeout(tint, 60)));
const guard = f => { try { return f(); } catch (e) { console.error(e); } };
function apply(t) {
  guard(() => T?.leave?.()); T = t; switching++; const my = switching, id = t.id, app = $('app'), dec = $('decor'); dress(t);
  for (const n of [stage, layer]) n.dataset.t = id; dec.innerHTML = t.decor || ''; $('pdecor').innerHTML = t.partyDecor || ''; $('logo').innerHTML = t.logo || 'SKAUPINGO';
  const bg = t.bar || getComputedStyle(stage).getPropertyValue('--bg').trim() || '#111'; document.body.style.background = bg; tint();
  app.hidden = false; barKey = ''; grids.forEach(g => g.rebuild()); paint(); layout(); guard(() => t.enter?.({ fx, spring, app, decor: dec }));
  document.fonts?.ready.then(() => { if (my === switching) { fits.clear(); grids.forEach(g => g.paint()); } });
}
async function setStyle(id) { let t; try { t = await load(id); } catch { const any = STYLES.find(s => themes[s]) || STYLES.find(s => s !== id); if (!any || setStyle.tried > 3) return; setStyle.tried = (setStyle.tried || 0) + 1; return setStyle(any); } apply(t); store.set('style', id); }
let ghost = null;
function peel(t) { // copy on top, new style underneath
  ghost?.remove(); ghost = stage.cloneNode(true); ghost.id = 'ghost'; ghost.style.pointerEvents = 'none'; ghost.setAttribute('aria-hidden', 'true'); const a = stage.querySelectorAll('canvas'), b = ghost.querySelectorAll('canvas'); a.forEach((c, i) => { try { b[i].getContext('2d').drawImage(c, 0, 0); } catch {} }); const nm = ghost.querySelector('#nm'); if (nm) nm.value = $('nm').value;
  stage.after(ghost); apply(t); stage.classList.add('lift'); ghost.classList.add('lift'); }
function settle() { ghost?.remove(); ghost = null; stage.classList.remove('lift'); stage.style.transform = ''; }
const lean = x => `translate3d(${x}px,${Math.abs(x) * .05}px,0) rotate(${x / 26}deg)`, under = k => `scale(${(.92 + .08 * k).toFixed(4)})`;
let sn; function nameTag() { const n = $('sname'), i = STYLES.filter(s => themes[s]).indexOf(T.id) + 1; n.textContent = T.name; n.style.visibility = 'visible'; sn?.cancel(); spring(n, [{ transform: 'translateY(-16px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 460, damping: 24 }); clearTimeout(nameTag.t); nameTag.t = setTimeout(() => { sn = n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }); sn.finished.then(() => { n.style.visibility = 'hidden'; sn.cancel(); }, () => {}); }, 1100); }
function fling(from, dir) { // throw the ghost off, bring the new card up
  const g = ghost, w = innerWidth, k = Math.min(1, Math.abs(from) / w); store.set('style', T.id); haptic(14); sfx.noise({ t: .16, vol: .1, f: 1800, to: 500, type: 'bandpass' }); nameTag(); if (calm) return settle();
  spring(stage, [{ transform: under(k) }, { transform: 'none' }], { stiffness: 300, damping: 24 }).finished.catch(() => {}).then(() => { if (!ghost) stage.classList.remove('lift'); }); stage.style.transform = '';
  g.animate([{ transform: lean(from) }, { transform: `translate3d(${dir * w * 1.35}px,${w * .16}px,0) rotate(${dir * 24}deg)` }], { duration: 400, easing: 'cubic-bezier(.3,.5,.4,1)', fill: 'forwards' }).finished.catch(() => {}).then(() => { g.remove(); if (ghost === g) ghost = null; }); }
async function flick(id, dir = -1) { if (T?.id === id || ghost) return; let t; try { t = await load(id); } catch { return toast('Náði ekki í stílinn. Prófaðu aftur.'); } dress(t); if (calm) { apply(t); store.set('style', id); return nameTag(); } peel(t); ghost.animate([{ transform: 'none' }, { transform: lean(-dir * 16) }], { duration: 110, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {}).then(() => ghost && fling(-dir * 16, dir)); }
const beside = d => { const l = STYLES.filter(s => themes[s]), i = l.indexOf(T?.id); return l.length > 1 ? themes[l[(i + d + l.length) % l.length]] : null; };

/* swipe: follows the finger, throws or springs back */
let sw = null, swiped = false; addEventListener('pointerdown', () => { swiped = false; }, true);
stage.addEventListener('pointerdown', e => { swiped = false; if (!T || ghost || !e.isPrimary || e.clientX < 18 || e.clientX > innerWidth - 18 || e.target.closest('input')) return; sw = { x: e.clientX, y: e.clientY, id: e.pointerId, el: e.target, dx: 0, v: 0, t: e.timeStamp }; });
addEventListener('pointermove', e => { if (!sw || e.pointerId !== sw.id) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
  if (!sw.on) { if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; } if (Math.abs(dx) < (phase() === 'play' ? 22 : 13) || Math.abs(dx) < Math.abs(dy) * 1.3) return; const t = beside(dx < 0 ? 1 : -1); if (!t) { sw = null; return; } sw.on = true; swiped = true; sw.dir = Math.sign(dx); sw.old = T; sw.x += dx; release(e); document.activeElement?.blur?.(); try { stage.setPointerCapture(e.pointerId); } catch {} peel(t); if (sw.el && !sw.el.isConnected) { sw.park = el('div', { hidden: true }); sw.park.append(sw.el); document.body.append(sw.park); } stage.style.transform = under(0); return; }
  let x = e.clientX - sw.x; if (x * sw.dir < 0) x = sw.dir * -Math.sqrt(Math.abs(x)) * 2; const dt = Math.max(1, e.timeStamp - sw.t); sw.v = sw.v * .4 + (x - sw.dx) / dt * .6; sw.t = e.timeStamp; sw.dx = x; if (ghost) { ghost.style.transform = lean(x); stage.style.transform = under(Math.min(1, Math.abs(x) / innerWidth)); } }, { passive: true });
function swEnd(e) { const s = sw; if (!s || (e && e.pointerId !== s.id)) return; sw = null; s.park?.remove(); setTimeout(() => { swiped = false; }, 80); if (!s.on || !ghost) return; const go = Math.abs(s.dx) > innerWidth * .26 || s.v * s.dir > .4; if (go && e?.type !== 'pointercancel') return fling(s.dx, s.dir); const g = ghost, end = () => { if (ghost !== g) return; apply(s.old); settle(); }; if (calm) return end(); g.style.transform = ''; spring(stage, [{ transform: stage.style.transform }, { transform: under(0) }], { stiffness: 380, damping: 30, keep: true }); spring(g, [{ transform: lean(s.dx) }, { transform: 'none' }], { stiffness: 420, damping: 30 }).finished.then(end, end).then(() => stage.getAnimations().filter(a => a.effect.target === stage).forEach(a => a.cancel())); }
addEventListener('pointerup', swEnd); addEventListener('pointercancel', swEnd); for (const n of ['touchend', 'touchcancel']) addEventListener(n, () => setTimeout(() => { if (sw?.on) swEnd(); }, 80), { passive: true });
addEventListener('click', e => { if (swiped && e.isTrusted) { e.stopPropagation(); e.preventDefault(); swiped = false; } }, true);
/* once per phone: the card peeks aside to show there are more underneath */
async function hintDeck() { if (window.SKP_BOARD || store.get('peek') || calm || ghost || sw || !['join', 'new'].includes(phase()) || document.activeElement === $('nm') || document.querySelector('dialog[open]')) return; const t = beside(1), old = T; if (!t) return; store.set('peek', 1); peel(t); stage.style.transform = under(0); const g = ghost, end = () => { if (ghost !== g) return; apply(old); settle(); }; try { await g.animate([{ transform: 'none' }, { transform: lean(-74) }], { duration: 420, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished; await wait(260); await spring(g, [{ transform: lean(-74) }, { transform: 'none' }], { stiffness: 260, damping: 22, keep: true }).finished; } catch {} end(); }

document.fonts?.addEventListener?.('loadingdone', () => { fits.clear(); grids.forEach(g => g.paint()); });

/* text that always fits: biggest size whose wrapped lines stay inside the square */
const pen = document.createElement('canvas').getContext('2d'), fits = new Map();
const VOW = 'aáeéiíoóuúyýæö';
function cut(w) { const p = window.SKP_SPLIT?.(w); let k = 0, best = 99; if (p) for (let i = 0, n = 0; i < p.length - 1; i++) { n += p[i].length; if (n < 3 || w.length - n < 3 || p[i].length < 2) continue; const d = Math.abs(n - w.length / 2) + (VOW.includes(p[i + 1][0].toLowerCase()) ? 3 : 0); if (d < best) { best = d; k = n; } }
  if (!k && !p) for (let i = 3; i < w.length - 3; i++) if (!VOW.includes(w[i].toLowerCase()) && VOW.includes(w[i + 1].toLowerCase()) && Math.abs(i - w.length / 2) < best) { best = Math.abs(i - w.length / 2); k = i; } return k ? [w.slice(0, k) + '-', w.slice(k)] : [w]; }
function fit(t, w, h, font, up) { const id = [t, w | 0, h | 0, font, up].join('|'); if (fits.has(id)) return fits.get(id); pen.font = font.replace('SIZE', '100px'); const m = s => pen.measureText(up ? s.toUpperCase() : s).width / 100;
  const run = split => { let first = null, words = t.split(' '); if (split) words = words.flatMap(x => x.length > (words.length > 1 ? 10 : 8) && m(x) * 12.5 > w ? cut(x).map((p, i, a) => i < a.length - 1 ? p + '\u0001' : p) : [x]); const sp = m(' '), ws = words.map(x => m(x.replace('\u0001', '')));
    for (let s = Math.min(w * .31, 21); s >= 7; s -= .5) { if (Math.max(...ws) * s > w) continue; const lines = []; let line = '', lw = 0; words.forEach((x, i) => { const brk = x.endsWith('\u0001'); x = x.replace('\u0001', ''); if (line && (lw + sp + ws[i]) * s > w) { lines.push(line); line = x; lw = ws[i]; } else { lw = line ? lw + sp + ws[i] : ws[i]; line = line ? line + ' ' + x : x; } if (brk) { lines.push(line); line = ''; lw = 0; } }); if (line) lines.push(line); if (lines.length * s * 1.1 <= h) { const r = [lines.join('\n'), s], lone = lines.some(l => l.length < 3 && lines.length > 1); if (!first) first = r; if (!lone) return s >= first[1] * .84 ? r : first; } } return first; };
  let a = run(false); if (!a || a[1] < Math.max(12.5, w * .2)) { const b = run(true); if (b && (!a || b[1] > a[1] + 2.5)) a = b; } a = a || [t, 7]; fits.set(id, a); return a; }

/* a bingo grid: used for your own card and for looking at others */
const grids = new Set();
function makeGrid(host, get, onTap) {
  const g = { host, cells: [], shown: [], rebuild() { host.replaceChildren(); g.cells = []; g.shown = []; const d = get(); for (let i = 0; i < 25; i++) { const b = el('button', { type: 'button', className: 'c' }); b.dataset.i = i; b.append(el('span', { className: 'bg' }), el('span', { className: 'hint' }), el('span', { className: 'txt' }), el('span', { className: 'mk' })); b.onclick = () => onTap(i, b); host.append(b); g.cells.push(b); const r = randFor(d?.seed || 1, i); b.style.setProperty('--r0', r(0).toFixed(3)); b.style.setProperty('--r1', r(1).toFixed(3)); b.style.setProperty('--r2', r(2).toFixed(3)); guard(() => T?.cell?.(b, { i, r, row: i / 5 | 0, col: i % 5 })); } g.paint(); },
    paint() { const d = get(); if (!T || !g.cells.length) return; const W = host.clientWidth / 5 - (parseFloat(getComputedStyle(host).columnGap) || 0) * .8, Hh = host.clientHeight / 5 - (parseFloat(getComputedStyle(host).rowGap) || 0) * .8; if (W > 0) host.style.setProperty('--cw', W.toFixed(1) + 'px'); const h = hints(d?.seed || 1), win = new Set(d ? wins(d).flat() : []); const cs = getComputedStyle(g.cells[0].querySelector('.txt')), font = `${cs.fontWeight} SIZE ${cs.fontFamily}`, up = cs.textTransform === 'uppercase', box = T.fit || { w: .86, h: .62 };
      g.cells.forEach((b, i) => { const t = d?.cells[i] || '', x = !!d?.marks[i], hint = h[i]; b.className = 'c' + (t ? ' has' : ' e') + (hint ? ' h' : '') + (x ? ' x' : '') + (win.has(i) ? ' w' : '') + (b.classList.contains('pressing') ? ' pressing' : '') + (b.classList.contains('sel') ? ' sel' : ''); b.children[1].textContent = hint; const [tx, fs] = t && W > 0 ? fit(t, W * box.w, Hh * box.h, font, up) : ['', 12]; b.children[2].textContent = tx; b.style.setProperty('--fs', fs + 'px');
        const mk = b.children[3]; if (x !== !!g.shown[i]) { if (x) { if (!mk.firstChild) mk.innerHTML = guard(() => T.mark({ i, r: randFor(d.seed, i) })) || ''; } else if (!mk.dataset.busy) mk.replaceChildren(); g.shown[i] = x; }
        b.setAttribute('aria-label', (t || 'Tómur reitur') + (hint ? ', ' + hint : '') + (x ? ', stimplað' : '')); b.setAttribute('aria-pressed', x);
        const o = x && d ? objections(d.id, i) : 0; let q = b.querySelector('.ob'); if (o && !q) { q = el('i', { className: 'ob' }); b.append(q); } if (q) { q.textContent = o + '!'; q.hidden = !o; } }); } };
  grids.add(g); return g;
}
function layout() { const b = $('board'); if ($('app').hidden || !T) return; const s = getComputedStyle(b), w = b.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), h = b.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom), max = T.ratio || 1.16, min = T.ratioMin || .82; let gw = w, gh = Math.min(h, w * max); if (gh < gw * min) gw = gh / min; $('grid').style.setProperty('--gw', (gw | 0) + 'px'); $('grid').style.setProperty('--gh', (gh | 0) + 'px'); grids.forEach(g => g.paint()); }
new ResizeObserver(() => layout()).observe($('board'));

/* which hint words sit where: from the player's seed, so every card differs */
function hints(seed) { let s = seed >>> 0 || 1; const r = () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 >>> 0) ^ s >>> 13) >>> 0; const sh = a => { for (let i = a.length - 1; i > 0; i--) { const j = r() % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const spots = []; for (const i of sh([...Array(25).keys()])) { if (spots.length < 8 && !spots.some(j => Math.abs((i / 5 | 0) - (j / 5 | 0)) + Math.abs(i % 5 - j % 5) === 1)) spots.push(i); } const o = Array(25).fill(''); sh([...HINTS]).forEach((h, i) => { if (spots[i] != null) o[spots[i]] = h; }); return o; }

/* ---------- room and players ---------- */
let room = (location.hash.toLowerCase().match(/^#([a-z0-9-]{8,60})/) || [])[1] || '';
const practice = room.startsWith('prufa-'), START = practice ? 0 : START_TONIGHT;
let me = null, peers = new Map(), newest = null;
const AV = window.SKP_AV || { all: {}, face: () => null, shout() {} };
addEventListener('hashchange', () => location.reload());
const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', num = v => Number.isFinite(v) && v >= 0 ? v : 0;
function clean(d, id) { if (!d || typeof d !== 'object' || d.id !== id) return null; return { id, name: str(d.name, 18) || '?', av: AV.all[d.av] ? d.av : '', seed: num(d.seed), cells: Array.from({ length: 25 }, (_, i) => str(d.cells?.[i], 38)), marks: Array.from({ length: 25 }, (_, i) => num(d.marks?.[i])), lock: num(d.lock), bingo: num(d.bingo), joined: num(d.joined), rev: num(d.rev), ref: num(d.ref), gone: !!d.gone, obj: Array.isArray(d.obj) ? d.obj.filter(o => typeof o === 'string' && o.length < 40).slice(0, 300) : [] }; }

/* small MQTT 3.1.1 client: publish and subscribe over WebSocket */
class Mq {
  constructor(url, sub, msg, state) { Object.assign(this, { url, sub, msg, state, up: false, wait: 800 }); this.open(); }
  str(s) { const b = new TextEncoder().encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  pkt(h, body) { const l = []; let n = body.length; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; l.push(d); } while (n); const o = new Uint8Array(1 + l.length + body.length); o[0] = h; o.set(l, 1); o.set(body, 1 + l.length); return o; }
  open() { clearTimeout(this.rt); let ws; try { ws = new WebSocket(this.url, 'mqtt'); } catch { return this.retry(); } this.ws = ws; ws.binaryType = 'arraybuffer'; this.buf = new Uint8Array(0); const dead = setTimeout(() => { if (!this.up) ws.close(); }, 9000);
    ws.onopen = () => ws.send(this.pkt(0x10, [...this.str('MQTT'), 4, 2, 0, 40, ...this.str('skp-' + rnd(14))]));
    ws.onmessage = e => { if (this.ws !== ws) return; this.last = Date.now(); const a = new Uint8Array(e.data), b = new Uint8Array(this.buf.length + a.length); b.set(this.buf); b.set(a, this.buf.length); this.buf = b; this.read(); };
    ws.onclose = () => { clearTimeout(dead); if (this.ws !== ws) return; clearInterval(this.pt); const was = this.up; this.up = false; if (was) this.state(); this.retry(); }; ws.onerror = () => ws.close(); }
  retry() { clearTimeout(this.rt); this.rt = setTimeout(() => this.open(), this.wait); this.wait = Math.min(this.wait * 1.7, 12000); }
  read() { for (;;) { const b = this.buf; if (b.length < 2) return; let n = 0, m = 1, i = 1, d; do { if (i >= b.length) return; d = b[i++]; n += (d & 127) * m; m *= 128; } while (d & 128 && i < 5); if (b.length < i + n) return; const t = b[0] >> 4, q = b[0] >> 1 & 3, p = b.subarray(i, i + n); this.buf = b.slice(i + n);
    if (t === 2) { if (p[1] !== 0) { this.ws.close(); return; } this.ws.send(this.pkt(0x82, [0, 1, ...this.str(this.sub), 0])); this.pt = setInterval(() => { if (Date.now() - this.last > 25000) this.drop(); else if (this.ws.readyState === 1) this.ws.send(new Uint8Array([0xC0, 0])); }, 10000); }
    else if (t === 9) { this.up = true; this.wait = 800; this.state(true); }
    else if (t === 3) { const l = p[0] << 8 | p[1]; this.msg(new TextDecoder().decode(p.subarray(2, 2 + l)), p.slice(2 + l + (q ? 2 : 0))); } } }
  pub(topic, data) { if (!this.up || this.ws?.readyState !== 1) return; const h = this.str(topic), o = new Uint8Array(h.length + data.length); o.set(h); o.set(data, h.length); this.ws.send(this.pkt(0x31, o)); }
  drop() { const o = this.ws; this.ws = null; clearInterval(this.pt); if (this.up) { this.up = false; this.state(); } try { o?.close(); } catch {} this.wait = 800; this.open(); }
  poke() { if (this.up && this.ws?.readyState === 1 && Date.now() - (this.last || 0) < 22000) return; if (this.ws?.readyState === 0) return; this.drop(); }
}
let links = [], key, base;
async function net() { const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); key = await crypto.subtle.importKey('raw', await sha('skaupingo|key|' + room), 'AES-GCM', false, ['encrypt', 'decrypt']); base = 'skaupingo/' + [...await sha('skaupingo|topic|' + room)].slice(0, 14).map(b => b.toString(16).padStart(2, '0')).join('') + '/p/';
  links = BROKERS.map(u => { const k = { seen: new Map() }; k.mq = new Mq(u, base + '+', (t, b) => got(t, b, k), fresh => { paintNet(); if (fresh) { k.seen.clear(); setTimeout(() => sync(k), 1500); } }); return k; }); }
async function got(topic, b, k) { const id = topic.slice(base.length); if (b.length < 29 || b.length > 20000 || !/^[a-z0-9]{6,20}$/.test(id)) return; try { const d = clean(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, key, b.subarray(12)))), id); if (!d) return; k.seen.set(id, Math.max(d.rev, k.seen.get(id) || 0)); take(d); } catch {} }
async function send(d, only) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(d)))), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); for (const k of only ? [only] : links) if (k.mq.up) { k.mq.pub(base + d.id, o); k.seen.set(d.id, d.rev); } }
function sync(k) { for (const d of [...(me ? [me] : []), ...peers.values()]) if ((k.seen.get(d.id) || 0) < d.rev) send(d, k); } // give the relay what it forgot
const cheered = {}; // a bingo that was undone by accident and restored is not celebrated twice
function take(d) {
  if (me && d.id === me.id) { if (d.rev > me.rev) { if (d.gone) { leave(true); return toast('Spjaldið þitt var fjarlægt'); } const cut = d.ref > (me.ref || 0) ? me.cells.filter((c, i) => me.marks[i] && !d.marks[i]) : []; me = d; store.set(room + ':me', me); paint(); if (cut.length) { toast('Dómarinn tók af þér: „' + cut.join('“, „') + '“'); haptic(60); } } return; }
  const o = peers.get(d.id); if (o && o.rev >= d.rev) return; peers.set(d.id, d); store.set(room + ':peers', [...peers.values()]);
  if (!d.gone && me) { const n = now(); if (!o && n - d.joined < 15000) toast(d.name + ' er með'); d.marks.forEach((t, i) => { if (t && !(o && o.marks[i]) && n - t < 45000) tell(d, d.cells[i], t); }); if (d.bingo && !(o && o.bingo) && n - d.bingo < 90000 && cheered[d.id] !== d.bingo) { cheered[d.id] = d.bingo; party(d); }
    if (o) for (const x of d.obj.filter(x => x.startsWith(me.id + ':') && !o.obj.includes(x))) { const i = +x.split(':')[1]; if (me.marks[i]) { toast(d.name + ' mótmælir: „' + me.cells[i] + '“'); haptic(30); } } }
  paint();
}
function tell(d, x, t) { newest = { n: d.name, x, t, av: d.av }; }
let deb; function save() { me.rev = Math.max(me.rev + 1, now()); store.set(room + ':me', me); clearTimeout(deb); deb = setTimeout(() => key && me && send(me), 120); paint(); }

/* ---------- rules ---------- */
const started = () => practice || now() >= START;
const wins = d => LINES.filter(l => l.every(i => d.marks[i]));
const one = n => n % 10 === 1 && n % 100 !== 11;
const count = d => d.marks.filter(Boolean).length, filled = d => d.cells.filter(Boolean).length;
const everyone = () => [...(me ? [me] : []), ...peers.values()].filter(d => !d.gone);
const ranked = () => everyone().sort((a, b) => (a.bingo || 9e15) - (b.bingo || 9e15) || count(b) - count(a) || filled(b) - filled(a) || a.joined - b.joined);
/* same number of squares = same place */
const place = d => 1 + everyone().filter(x => x !== d && (d.bingo ? x.bingo && x.bingo < d.bingo : x.bingo || count(x) > count(d))).length;
const objections = (id, i) => everyone().filter(d => d.obj.includes(id + ':' + i)).length;
const phase = () => !room ? 'new' : !me ? 'join' : !me.lock ? 'fill' : started() ? 'play' : 'wait';
/* nearly empty or last-minute cards get until 22:40; who gets that is decided once, at 22:30 */
function autolock() { if (me && !me.lock && !practice && now() >= START && me.joined < START) { const g = room + ':grace', late = store.get(g) === me.id; if (now() < START + 6e5 && (late || me.joined >= START - 9e5 || filled(me) < 15)) { if (!late) store.set(g, me.id); return; } if ($('ed').open) { keep(); shut($('ed')); } me.lock = late ? START + 6e5 : START; save(); toast('Skaupið er byrjað. Spjöldin eru læst!'); haptic(40); } }

/* ---------- drawing the screen ---------- */
const mine = makeGrid($('grid'), () => me, (i, b) => tap(i, b));
/* Chrome can keep a stale touch map after a big animated layer is removed: repaint the board, and find the square by position if a tap still misses it */
const nudge = () => { const b = $('board'); b.style.zIndex = 3; requestAnimationFrame(() => requestAnimationFrame(() => { b.style.zIndex = ''; })); };
addEventListener('click', e => { if (!e.isTrusted || !stage.contains(e.target) || e.target.closest('button,a,input,dialog') || document.querySelector('dialog[open]')) return; const c = mine.cells.find(c => { const q = c.getBoundingClientRect(); return e.clientX > q.left && e.clientX < q.right && e.clientY > q.top && e.clientY < q.bottom; }); if (c) { c.click(); nudge(); } });
function paint() {
  const p = phase(); for (const n of [document.body, stage, layer]) n.dataset.phase = p; if (!T) return; $('join').hidden = p !== 'join'; $('newroom').hidden = p !== 'new'; $('tag').hidden = !practice; stage.toggleAttribute('data-practice', practice); $('tag').textContent = 'Æfing'; $('lost').hidden = !everyone().length; grids.forEach(g => g.host.isConnected && g.paint()); bar(p); if ($('rank').open) rows(); if ($('card').open) card(); window.SKP_X?.paint(); }
const left = () => { let s = Math.max(0, Math.ceil((START - now()) / 1000)); return [s / 3600 | 0, (s / 60 | 0) % 60, s % 60].map((x, i) => i ? String(x).padStart(2, '0') : x).join(':'); };
let barKey = '';
function bar(p) { const f = me ? filled(me) : 0, pl = me ? place(me) : 0, w = me ? wins(me).length : 0; const k = [p, started(), f, w > 0, me?.bingo, pl, everyone().length, newest?.t, newest?.x, me && count(me)].join('|'); if (k === barKey) return; const oldPhase = barKey.split('|')[0]; barKey = k;
  const m = $('msg'), a = $('acts'), B = (t, c, fn) => el('button', { type: 'button', className: 'btn ' + c, textContent: t, onclick: fn }), num = t => el('span', { className: 'num', id: 'cd', textContent: t });
  if (p === 'new' || p === 'join') { const n = everyone().length; m.replaceChildren(n ? 'Komin í leikinn: ' + n : started() && !practice ? 'Skaupið er byrjað' : 'Skaupið byrjar 22:30'); a.replaceChildren(); }
  else if (p === 'fill') { m.replaceChildren(...(started() ? f ? [el('b', { textContent: f + ' af 25' }), ' reitir komnir'] : ['Ýttu á reit og skrifaðu spá'] : [num(left()), f ? f + ' af 25 komnir' : 'Ýttu á reit og skrifaðu spá'])); a.replaceChildren(B('Læsa', '', lock)); }
  else if (p === 'wait') { m.replaceChildren(num(left()), 'Spjaldið er tilbúið'); a.replaceChildren(B('Breyta', 'alt', () => { me.lock = 0; save(); })); }
  else if (w && !me.bingo) { m.replaceChildren(el('b', { textContent: 'Fjórir í röð!' })); const s = B('ÖSKRA BINGÓ!', 'hot', shout); a.replaceChildren(s); if (!calm) s.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 760, iterations: Infinity, easing: 'ease-in-out' }); }
  else { const fresh = newest && now() - newest.t < 90000; m.replaceChildren(...(fresh ? [AV.face(newest.av, 'fb') || '', el('b', { textContent: newest.n }), ' ' + (newest.x === 'BINGÓ!' ? 'er með bingó!' : '„' + newest.x + '“')] : me.bingo ? ['Þú ert með bingó!'] : count(me) ? [el('b', { textContent: count(me) }), (one(count(me)) ? ' reitur, ' : ' reitir, ') + pl + '. sæti'] : ['Ýttu á reit þegar spáin birtist'])); a.replaceChildren(B('Staðan', '', openRank)); if (fresh && !calm) spring(m, [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 380, damping: 24 }); }
  if (oldPhase && oldPhase !== p) spring($('bar'), [{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 320, damping: 24 }); }
function rows() { $('rows').replaceChildren(...ranked().map(d => { const s = d.lock && started(); return el('li', { className: (d.bingo ? 'b ' : '') + (d === me ? 'me' : '') }, el('button', { type: 'button', onclick: () => show(d.id) }, el('span', { className: 'n', textContent: d.bingo || s && count(d) ? place(d) : '' }), AV.face(d.av, 'fr') || '', el('span', { className: 't', textContent: d.name }), el('span', { className: 'v', textContent: d.bingo ? 'Bingó ' + clock(d.bingo) : s ? count(d) + (one(count(d)) ? ' reitur' : ' reitir') : d.lock ? 'Tilbúið' : filled(d) + ' af 25' }))); })); }
function paintNet() { const up = links.some(k => k.mq.up); $('net').textContent = up ? 'Tengt' : 'Ótengt, en leikurinn virkar samt'; }
function tick() { autolock(); if (practice && !tick.warn && now() > START_TONIGHT - 6e5 && now() < START_TONIGHT + 36e5) { tick.warn = 1; toast('Þú ert í æfingu! Farðu í valmyndina og „Fara í alvöru leikinn“.'); } if (me && document.body.dataset.phase !== phase()) { paint(); awake(); } else if (T) bar(phase()); const c = $('cd'); if (c && c.isConnected) c.textContent = left(); if (newest && now() - newest.t > 90000) { newest = null; paint(); }
  if (now() >= NEWYEAR && now() < NEWYEAR + 60000 && !tick.ny && !practice) { tick.ny = 1; bang({ title: '2027!', who: 'Gleðilegt nýtt ár!', btn: 'Skál!', loud: true }); } }

/* ---------- playing ---------- */
const lastTap = []; let lost = null;
function tap(i, b) {
  if (!me) return; const p = phase(); if (p === 'fill') return edit(i);
  if (p === 'wait') { nope(b); return toast('Spjaldið er læst. Ýttu á „Breyta“ ef þú vilt laga eitthvað.'); }
  if (!me.cells[i]) { nope(b); return toast('Þessi reitur er tómur'); }
  if (performance.now() - (lastTap[i] ?? -1e4) < 450) return; lastTap[i] = performance.now();
  const mk = b.querySelector('.mk'), r = randFor(me.seed, i), was = wins(me).length, safe = f => { try { return f(); } catch (e) { console.error(e); } }, ctx = { i, r, mk, fx, spring, sfx, wait, calm, haptic, board: $('board'), grid: $('grid') };
  if (me.marks[i]) { me.marks[i] = 0; if (!wins(me).length && me.bingo) { lost = { t: me.bingo, at: now(), i }; me.bingo = 0; } mk.dataset.busy = '1'; haptic(8); Promise.resolve(safe(() => T.unmark ? T.unmark(b, ctx) : mk.animate([{ opacity: 1 }, { opacity: 0 }], 160).finished)).catch(() => {}).finally(() => { delete mk.dataset.busy; if (!me?.marks[i]) mk.replaceChildren(); }); save(); return; }
  delete mk.dataset.busy; mk.getAnimations({ subtree: true }).forEach(a => a.cancel()); mk.innerHTML = safe(() => T.mark({ i, r })) || ''; mine.shown[i] = true; me.marks[i] = now(); if (!wins(me).length) me.bingo = 0; else if (!me.bingo && lost && lost.i === i && now() - lost.at < 60000) { me.bingo = lost.t; lost = null; } haptic(18); save(); safe(() => T.stamp?.(b, ctx)); awake();
  if (!was && wins(me).length && !me.bingo) { const l = wins(me)[0], cells = l.map(j => mine.cells[j]); setTimeout(() => { if (!me || !wins(me).length || me.bingo) return; [900, 1600, 2600].forEach(t => setTimeout(nudge, t)); T.line?.(cells, ctx); haptic([30, 40, 30, 40, 60]); if (!T.line) cells.forEach((c, k) => spring(c, [{ transform: 'scale(1)' }, { transform: 'scale(1.16)', offset: .3 }, { transform: 'none' }], { stiffness: 380, damping: 14, delay: k * 80 })); if (!T.line) [523, 659, 784, 1047].forEach((f, k) => sfx.tone({ f, t: .25, vol: .12, type: 'triangle', at: k * .08 })); }, calm ? 0 : 480); }
}
function nope(b) { haptic(30); if (!calm) b.animate([0, -6, 5, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 300 }); }
function shout() { if (!wins(me).length) return; me.bingo = now(); save(); party(me); }
let partyOf = ''; function party(d) { if ($('party').open && partyOf === me?.id && d.id !== me.id) return toast(d.name + ' er líka með bingó!'); partyOf = d.id; bigFace(d.av); const pl = ranked().filter(x => x.bingo).findIndex(x => x.id === d.id) + 1; tell(d, 'BINGÓ!', d.bingo); bang({ title: 'BINGÓ!', who: d.name + (pl > 1 ? ', ' + pl + '. sæti' : ''), line: (wins(d)[0] || []).map(i => d.cells[i]), btn: d === me ? 'Halda áfram' : 'Vel gert!', loud: true, auto: d === me ? 0 : 15000 }); }
let at; function bang(o) { if ($('ed').open) keep(); document.querySelectorAll('dialog[open]').forEach(x => x.id !== 'party' && x.close()); const d = $('party'); $('pt').textContent = o.title; $('pw').textContent = o.who; $('pl').replaceChildren(...(o.line || []).map(t => el('li', { textContent: '„' + t + '“' }))); $('pb').replaceChildren(el('button', { type: 'button', className: 'btn', textContent: o.btn, onclick: () => endParty() })); if (!d.open) d.showModal(); document.activeElement?.blur?.(); hostFx(); clearTimeout(at); if (o.auto) at = setTimeout(endParty, o.auto);
  if (!calm) { d.animate([{ clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(120% at 50% 60%)' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }); spring($('pt'), [{ transform: 'scale(.2) rotate(-14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 260, damping: 11, delay: 160 }); spring($('pw'), [{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 300, damping: 18, delay: 340 }); [...$('pl').children].forEach((l, i) => spring(l, [{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 340, damping: 20, delay: 480 + i * 80 })); }
  if (o.loud) { sfx.fanfare(); haptic([60, 40, 60, 40, 200]); } if (T?.party) T.party({ fx, spring, sfx, root: d, decor: $('pdecor'), calm }); else { fx.confetti({ colors: ['#fff', '#ffd34d', '#111'] }); for (let i = 0; i < 9; i++) fx.firework({ x: innerWidth * (.15 + Math.random() * .7), y: innerHeight * (.1 + Math.random() * .4), colors: ['#fff'], delay: i * .5, quiet: i > 3 }); } }
$('party').addEventListener('close', () => { if ($('party').contains($('toast'))) layer.append($('toast')); clearTimeout(at); fx.clear(); hostFx(); });
function endParty() { clearTimeout(at); const d = $('party'); if (!d.open) return; const done = () => { d.close(); fx.clear(); hostFx(); }; if (calm) return done(); d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 }).finished.then(done, done); }

/* ---------- filling in ---------- */
let ei = 0;
function edit(i) { ei = i; const d = $('ed'); $('edt').textContent = hints(me.seed)[ei] || 'Þín spá'; $('edn').textContent = filled(me) + ' af 25'; $('edi').value = me.cells[ei]; $('edi').placeholder = hints(me.seed)[ei] ? 'Hver eða hvað?' : 'Hvað kemur í Skaupinu?'; if (!d.open) open(d); $('edi').focus(); mine.cells.forEach((c, k) => c.classList.toggle('sel', k === ei)); }
function keep() { const v = $('edi').value.trim().replace(/\s+/g, ' '); if (me && !me.lock && v !== me.cells[ei]) { me.cells[ei] = v; save(); if (v) { const b = mine.cells[ei]; spring(b.querySelector('.txt'), [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 460, damping: 18 }); sfx.tone({ f: 420 + filled(me) * 22, t: .09, vol: .05, type: 'triangle' }); } } }
function next() { keep(); for (let k = 1; k <= 25; k++) { const j = (ei + k) % 25; if (!me.cells[j]) { const swap = $('edt'); if (!calm) spring(swap, [{ transform: 'translateX(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 420, damping: 26 }); return edit(j); } } shut($('ed')); toast('Spjaldið er fullt! Læstu því þegar þú ert til.'); }
let sure = 0; function lock() { const f = filled(me); if (f < 25 && now() - sure > 5000) { sure = now(); return toast((25 - f) + (one(25 - f) ? ' reitur er tómur' : ' reitir eru tómir') + '. Ýttu aftur til að læsa samt.'); } me.lock = now(); hideToast(); haptic([20, 40, 30]); sfx.noise({ t: .09, vol: .25, f: 1400 }); sfx.tone({ f: 180, to: 90, t: .16, vol: .2 }); save(); mine.cells.forEach((b, i) => spring(b, [{ transform: 'scale(1)' }, { transform: 'scale(.88)', offset: .15 }, { transform: 'none' }], { stiffness: 480, damping: 16, delay: (i % 5 + (i / 5 | 0)) * 26 })); awake(); }

/* ---------- others ---------- */
let sid = '', otherGrid = null;
function show(id) { if (id === me?.id) return shut($('rank')); sid = id; $('cg').replaceChildren(); otherGrid && grids.delete(otherGrid); otherGrid = null; swapSheet($('rank'), $('card')); card(); }
function card() { const d = peers.get(sid); if (!d || d.gone) return shut($('card')); $('cn').textContent = d.name; const ok = d.lock && started() && me.lock; $('ch').textContent = ok ? 'Trúirðu þessu ekki? Ýttu á reitinn til að mótmæla.' + (d.lock > START && !practice ? ' Spjaldið var læst ' + clock(d.lock) + '.' : '') : started() && !me.lock ? 'Læstu þínu spjaldi fyrst. Bannað að kíkja!' : started() ? 'Er enn að fylla út.' : 'Spjaldið sést þegar Skaupið byrjar. Bannað að kíkja!';
  if (!ok) { $('cg').replaceChildren(); otherGrid && grids.delete(otherGrid); otherGrid = null; return; }
  if (!otherGrid) { const h = el('div', { className: 'grid' }), b = el('div', { className: 'board' }, h); $('cg').replaceChildren(b); const s = getComputedStyle(b), w = Math.min(b.clientWidth, 380) - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); h.style.setProperty('--gw', w + 'px'); h.style.setProperty('--gh', w * 1.02 + 'px'); otherGrid = makeGrid(h, () => peers.get(sid), (i, c) => { const p = peers.get(sid); if (!p?.marks[i]) return; const k = p.id + ':' + i, on = me.obj.includes(k); me.obj = on ? me.obj.filter(x => x !== k) : [...me.obj, k]; haptic(20); save(); }); otherGrid.rebuild(); } else otherGrid.paint(); }

/* ---------- sheets: spring in, drag down to close ---------- */
function open(d) { if (d.open) return; d.showModal(); if (d.id !== 'ed') document.activeElement?.blur?.(); if (calm) return; const n = d.querySelector('.in'), top = d.classList.contains('top'); n.getAnimations().forEach(a => a.cancel()); spring(n, [{ transform: `translateY(${top ? '-105%' : '105%'})` }, { transform: 'none' }], { stiffness: 340, damping: 32 }); d.animate([{ '--dim': 0 }, { '--dim': .5 }], 200); }
function shut(d, from = 0) { if (!d.open || d._going) return Promise.resolve(); if (calm) { d.close(); return Promise.resolve(); } d._going = true; const n = d.querySelector('.in'), top = d.classList.contains('top'); return n.animate([{ transform: `translateY(${from}px)` }, { transform: `translateY(${top ? '-105%' : '105%'})` }], { duration: 230, easing: 'cubic-bezier(.4,0,.9,.6)', fill: 'forwards' }).finished.catch(() => {}).then(() => { d._going = false; d.close(); n.getAnimations().forEach(a => a.cancel()); n.style.transform = ''; }); }
const swapSheet = (a, b) => { if (a.open) a.close(); open(b); };
document.querySelectorAll('.sheet').forEach(d => { d.addEventListener('click', e => { if (e.target !== d || (d.id === 'mug' && me && !me.av)) return; if (d.id === 'ed') keep(); shut(d); }); d.addEventListener('cancel', e => { e.preventDefault(); if (d.id === 'ed') keep(); shut(d); }); d.addEventListener('close', () => { if (d.contains($('toast'))) layer.append($('toast')); if (d.id === 'ed') mine.cells.forEach(c => c.classList.remove('sel')); });
  const g = d.querySelector('.grab'); if (!g) return; const n = d.querySelector('.in'); let y0 = null, y = 0, v = 0, t0 = 0; g.addEventListener('pointerdown', e => { y0 = e.clientY; y = v = 0; t0 = e.timeStamp; g.setPointerCapture(e.pointerId); n.getAnimations().forEach(a => a.cancel()); }); g.addEventListener('pointermove', e => { if (y0 == null) return; const ny = e.clientY - y0, dt = Math.max(1, e.timeStamp - t0); v = (ny - y) / dt; t0 = e.timeStamp; y = ny; n.style.transform = `translateY(${y > 0 ? y : -Math.sqrt(-y) * 2.2}px)`; }); const up = () => { if (y0 == null) return; y0 = null; if (y > 110 || v > .5) shut(d, Math.max(0, y)); else { const f = n.style.transform; n.style.transform = ''; spring(n, [{ transform: f || 'none' }, { transform: 'none' }], { stiffness: 420, damping: 28 }); } }; g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); });
const openRank = () => { rows(); paintNet(); open($('rank')); };

/* ---------- toast ---------- */
let tm, ta; function hideToast() { clearTimeout(tm); $('toast').style.visibility = 'hidden'; }
function toast(t) { const n = $('toast'), host = [...document.querySelectorAll('dialog[open]')].pop() || layer; if (n.parentNode !== host) host.append(n); $('tt').textContent = t; n.style.visibility = 'visible'; ta?.cancel(); ta = spring(n, [{ transform: 'translateY(60px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 420, damping: 24 }); clearTimeout(tm); tm = setTimeout(() => { if (calm) return hideToast(); n.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(20px)' }], { duration: 180 }).finished.then(hideToast, () => {}); }, 3400); }

/* ---------- joining and leaving ---------- */
function start(d, fresh) { me = d; if (fresh) setTimeout(() => { if (!document.querySelector('dialog[open]')) mugs(); }, calm ? 0 : 520); peers.delete(d.id); save(); mine.rebuild(); awake(); [...mine.cells].forEach((b, i) => spring(b, [{ transform: 'scale(.5) translateY(30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 360, damping: 19, delay: (i % 5 + (i / 5 | 0)) * 28 })); sfx.tone({ f: 520, to: 1040, t: .2, vol: .1, type: 'triangle' }); }
function claim(d) { shut($('back')); start({ ...d, obj: [...d.obj], cells: [...d.cells], marks: [...d.marks] }); toast('Gaman að sjá þig aftur, ' + d.name + '!'); }
/* the faces: tap one, tap again to take it off */
const FACES = 'a16 a07 a11 a04 a14 a06 a10 a13 a01 a15 a08 a20 a19 a02 a17 a03 a12 a09 a18 a05'.split(' ').filter(a => AV.all[a]);
function faces(host, get, set) { if (!host) return; const show = () => { const v = get(); host.classList.toggle('one', !!v); [...host.children].forEach(b => { b.classList.toggle('on', b.dataset.a === v); b.setAttribute('aria-pressed', b.dataset.a === v); }); };
  host.replaceChildren(...FACES.map((a, i) => { const b = AV.face(a, 'live', 'button'); b.type = 'button'; b.dataset.a = a; b.setAttribute('aria-label', 'Andlit ' + (i + 1)); b.onclick = () => { set(a); show(); $('gok').disabled = false; haptic(10); { AV.shout(b, 1000); sfx.tone({ f: 330 + i * 18, to: 620 + i * 18, t: .12, vol: .14, type: 'triangle' }); if (!calm) b.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-14%) rotate(-9deg)', offset: .18 }, { transform: 'rotate(8deg)', offset: .4 }, { transform: 'rotate(-5deg)', offset: .62 }, { transform: 'rotate(2deg)', offset: .82 }, { transform: 'none' }], { duration: 760, easing: 'ease-in-out' }); } }; return b; })); show(); }
function bigFace(a) { $('pface')?.remove(); const f = AV.face(a, 'live'); if (!f) return; f.id = 'pface'; $('party').append(f); setTimeout(() => { if (!f.isConnected) return; f.classList.add('up'); AV.shout(f, 0); if (!calm) { spring(f, [{ transform: 'translateY(130%) rotate(14deg)' }, { transform: 'none' }], { stiffness: 170, damping: 13 }); f.firstChild.animate([{ transform: 'rotate(-7deg) translateY(0)' }, { transform: 'rotate(7deg) translateY(-7%)' }], { duration: 300, iterations: 26, direction: 'alternate', easing: 'ease-in-out' }); } }, calm ? 0 : 2600); }
function mugs() { if (!me || !FACES.length || !$('mug')) return; faces($('gfaces'), () => me?.av || '', a => { me.av = a; save(); }); $('gok').disabled = !me.av; open($('mug')); $('mug').querySelector('.in').scrollTop = 0; }
/* everybody has to pick one */
$('mug')?.addEventListener('cancel', e => { if (me && !me.av) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
if ($('gok')) $('gok').onclick = () => shut($('mug'));
$('join').onsubmit = e => { e.preventDefault(); const n = $('nm').value.trim().replace(/\s+/g, ' '); if (!n) { nope($('nm')); return $('nm').focus(); } const same = everyone().find(d => d.name.toLowerCase() === n.toLowerCase()); if (same && $('join').dataset.ok !== n) { $('join').dataset.ok = n; $('nm').blur(); return toast(same.name + ' er nú þegar með. Ert þetta þú? Ýttu á „Dastu út?“. Annars ýttu aftur.'); } $('nm').blur(); start({ id: rnd(10), name: n, av: '', seed: crypto.getRandomValues(new Uint32Array(1))[0], cells: Array(25).fill(''), marks: Array(25).fill(0), lock: 0, bingo: 0, joined: now(), rev: 0, gone: false, obj: [] }, true); };
$('lost').onclick = () => { $('who').replaceChildren(...everyone().map(d => el('button', { type: 'button', textContent: d.name, onclick: e => { const b = e.currentTarget; if (b.dataset.sure) return claim(peers.get(d.id) || d); $('who').querySelectorAll('[data-sure]').forEach(x => { delete x.dataset.sure; x.textContent = x.dataset.n; }); b.dataset.n = d.name; b.dataset.sure = 1; b.textContent = 'Já, ég er ' + d.name; } }))); open($('back')); };
function leave(remote) { if (!remote) { me.gone = true; me.rev = now(); send(me); } store.del(room + ':me'); me = null; newest = null; barKey = ''; document.querySelectorAll('dialog[open]').forEach(d => d.close()); mine.rebuild(); paint(); }

/* ---------- menus ---------- */
const go = (d, f) => () => { f?.(); swapSheet($('menu'), d); };
$('menub').onclick = () => { if ($('m-mug')) $('m-mug').hidden = !me; $('m-snd').textContent = mute ? 'Kveikja á hljóði' : 'Slökkva á hljóði'; $('m-try').textContent = practice ? 'Fara í alvöru leikinn' : 'Prófa í æfingaleik'; $('m-quit').hidden = !me; $('m-inv').hidden = $('m-try').hidden = !room; open($('menu')); };
$('m-snd').onclick = () => { mute = !mute; store.set('mute', mute); $('m-snd').textContent = mute ? 'Kveikja á hljóði' : 'Slökkva á hljóði'; };
$('m-try').onclick = () => { location.hash = practice ? room.replace(/^prufa-/, '') : 'prufa-' + room; };
let qs = 0; $('m-quit').onclick = () => { if (now() - qs > 5000) { qs = now(); return toast('Ýttu aftur til að hætta. Spjaldið þitt hverfur.'); } leave(); };
$('m-rules').onclick = go($('rules'));
$('m-cheat').onclick = go($('cheat'), () => wall()); if ($('m-mug')) $('m-mug').onclick = async () => { await shut($('menu')); mugs(); };
if ($('hintb')) $('hintb').onclick = async () => { const i = ei; keep(); await shut($('ed')); wall(i); open($('cheat')); };
function wall(at = -1) { const can = phase() === 'fill', used = new Set((me?.cells || []).map(c => c.toLowerCase())); $('cheat').querySelector('.in').scrollTop = 0; $('wall').replaceChildren(...CHEAT.map(t => el('button', { type: 'button', className: used.has(t.toLowerCase()) ? 'used' : '', textContent: t, onclick: async e => { if (phase() !== 'fill' || e.currentTarget.classList.contains('used')) return; const h = hints(me.seed); let i = at; if (i < 0) i = me.cells.findIndex((c, k) => !c && !h[k]); if (i < 0) i = me.cells.findIndex(c => !c); if (i < 0) return toast('Spjaldið er fullt'); me.cells[i] = t; e.currentTarget.classList.add('used'); haptic(12); save(); if (at < 0) return toast('„' + t + '“ komið á spjaldið, ' + filled(me) + ' af 25'); await shut($('cheat')); const b = mine.cells[i]; spring(b.querySelector('.txt'), [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 460, damping: 18 }); } }))); }
const link = () => location.origin + location.pathname + '#' + room.replace(/^prufa-/, '');
$('m-inv').onclick = go($('share'), () => { $('url').textContent = link(); const q = () => { const c = qrcode(0, 'M'); c.addData(link()); c.make(); $('qr').innerHTML = c.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }; if (window.qrcode) q(); else document.head.append(el('script', { src: 'qr.js?v=b7', onload: q, onerror: () => { $('qr').hidden = true; } })); });
$('cp').onclick = async () => { try { await navigator.clipboard.writeText(link()); toast('Linkur afritaður'); } catch { getSelection().selectAllChildren($('url')); toast('Haltu inni á linknum til að afrita'); } };
$('ns').hidden = !navigator.share; $('ns').onclick = () => navigator.share({ title: 'SKAUPINGO', text: 'Komdu í SKAUPINGO!', url: link() }).catch(() => {});
$('styleb').onclick = async () => { const s = $('slist'), draw = () => s.replaceChildren(...STYLES.filter(i => themes[i]).map(i => { const t = themes[i], th = el('span', { className: 'th' }); th.innerHTML = t.thumb || ''; return el('button', { type: 'button', className: 'sc', ariaPressed: String(T?.id === i), onclick: async e => { haptic(14); s.querySelectorAll('.sc').forEach(x => x.setAttribute('aria-pressed', x === e.currentTarget)); await shut($('styles')); const l = STYLES, d = l.indexOf(i) >= l.indexOf(T.id) ? -1 : 1; flick(i, d); } }, th, t.name); })); draw(); open($('styles')); await Promise.allSettled(STYLES.map(load)); STYLES.forEach(i => themes[i] && dress(themes[i])); draw(); s.querySelector('[aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' }); };
$('mk').onclick = () => { location.hash = 'skaup-' + rnd(12); };
$('edf').onsubmit = e => { e.preventDefault(); next(); }; $('eds').onclick = () => { keep(); shut($('ed')); };

let wl; async function awake() { if (!me || !me.lock || !started() || wl) return; try { wl = await navigator.wakeLock.request('screen'); wl.onrelease = () => { wl = null; }; } catch {} }
const back = () => { if (document.visibilityState === 'visible') { links.forEach(k => k.mq.poke()); awake(); tick(); } };
document.addEventListener('visibilitychange', back); addEventListener('online', back); addEventListener('pageshow', back);
/* the same card open in two tabs: the newest one wins, and leaving in one leaves in both */
addEventListener('storage', e => { if (window.SKP_BOARD || !room || e.key !== 'skp:' + room + ':me') return; let m; try { m = JSON.parse(e.newValue); } catch {} const c = m && clean(m, m.id); if (!c || c.gone) { if (me) leave(true); } else if (!me || c.id !== me.id || c.rev > me.rev) { me = c; peers.delete(c.id); if ($('mug')?.open) $('mug').close(); mine.rebuild(); paint(); } });
addEventListener('focusout', () => setTimeout(() => scrollTo(0, 0), 60)); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });

/* ---------- go ---------- */
setInterval(() => { if (me && !me.av && ['fill', 'wait'].includes(phase()) && !document.querySelector('dialog[open]') && !$('app').hidden) mugs(); }, 1500);
window.SKP = { theme: register, spring, fx, sfx, wait, calm, haptic, star(cx, cy, R, r, n, rot = 0) { let d = ''; for (let i = 0; i < n * 2; i++) { const q = i % 2 ? r : R, a = (rot - 90 + i * 180 / n) * Math.PI / 180; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return d + 'Z'; }, _: { setStyle, flick, STYLES, get me() { return me; }, set me(v) { me = v; }, peers, paint, party, bang, tap, mine, ranked, everyone, wins, count, filled, place, one, clock, now, room, practice, started, START, LINES, send, store, toast, open, shut, openRank, left, link, get stage() { return stage; } } };
if (room) { const m = window.SKP_BOARD ? null : store.get(room + ':me'); if (m && m.id) { const c = clean(m, m.id); if (c && !c.gone) me = c; } for (const p of store.get(room + ':peers') || []) { const c = clean(p, p && p.id); if (c && (!me || c.id !== me.id)) peers.set(c.id, c); } net().catch(paintNet); }
window.SKP_BEFORE?.(window.SKP);
const saved = store.get('style');
setStyle(window.SKP_STYLE || (STYLES.includes(saved) ? saved : STYLES[crypto.getRandomValues(new Uint8Array(1))[0] % STYLES.length])).then(() => { tick(); setInterval(tick, 500);
  (window.requestIdleCallback || (f => setTimeout(f, 800)))(async () => { await Promise.allSettled(STYLES.map(load)); for (const i of STYLES) if (themes[i]) { dress(themes[i]); for (const m of (themes[i].fonts || '').matchAll(/family=([^:&]+)/g)) try { await document.fonts.load('16px "' + decodeURIComponent(m[1].replace(/\+/g, ' ')) + '"', 'SKAUPINGÐÞÆÖ'); } catch {} } setTimeout(hintDeck, 1500); }, { timeout: 2500 }); });
})();
