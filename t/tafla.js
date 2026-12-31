/* Tafla: the top card of a printed stack, 25 two-sided counters, one rubber band */
(() => {
const G = '#36a860', GE = '#1c7440', P = '#f4a9c8', PE = '#cf6f98', O = '#3d0d19', T = '#470f1e', Y = '#f2b52b', YE = '#b97c10', YL = '#ffd461', C = '#fbf0e4';
const S = SKP.star, { calm } = SKP, rm = (a, b, k) => a + (b - a) * k;

/* ---------- block lettering, 140 high, own drawing: [width, path] ---------- */
const R = (x, y, w, h, r = 5) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const dot = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const L = {
  S: [100, 'M46 0H100V42H50a6 6 0 0 0 0 12H54Q100 54 100 97T54 140H0V98H50a6 6 0 0 0 0-12H46Q0 86 0 43T46 0Z'],
  K: [108, 'M0 0H44V44L60 0H108L82 70L108 140H60L44 96V140H0Z'],
  A: [102, 'M0 140V50Q0 0 51 0T102 50V140H59V104H43V140Z' + dot(51, 58, 13)],
  U: [102, 'M0 0H44V86a7 7 0 0 0 14 0V0H102V92Q102 140 51 140T0 92Z'],
  P: [102, 'M0 0H56Q102 0 102 47T56 94H44V140H0Z' + dot(55, 47, 13)],
  I: [48, 'M0 0H48V140H0Z' + S(24, 27, 17, 6.6, 5)],
  N: [106, 'M0 0H44L62 58V0H106V140H62L44 82V140H0Z'],
  G: [102, 'M54 0H102V42H52a8 8 0 0 0-8 8V90a7 7 0 0 0 14 0V56H102V140H54Q0 140 0 70T54 0Z'],
  O: [108, 'M54 0Q108 0 108 70T54 140T0 70T54 0Z' + dot(54, 70, 27)],
  'Ó': [108, 'M46 0H92L66 27H34ZM54 34Q108 34 108 87T54 140T0 87T54 34Z' + dot(54, 87, 20)],
  B: [102, 'M0 0H56Q98 0 98 37Q98 60 80 68Q102 77 102 102Q102 140 58 140H0Z' + R(40, 36, 24, 13) + R(40, 88, 26, 13)],
  '!': [48, 'M0 0H48L39 86H9Z' + dot(24, 117, 23)],
  2: [100, 'M0 0H54Q100 0 100 43T54 86H50a6 6 0 0 0 0 12H100V140H0V97Q0 54 46 54H50a6 6 0 0 0 0-12H0Z'],
  0: [102, 'M51 0Q102 0 102 70T51 140T0 70T51 0Z' + R(43, 38, 16, 64, 8)],
  7: [100, 'M0 0H100V44L64 140H16L50 44H0Z']
};
const hands = (x, y, k) => `<path d="M${x} ${y}V${y - 17 * k}M${x} ${y}L${x - 7 * k} ${y - 12 * k}" stroke="${O}" stroke-width="${5 * k}" stroke-linecap="round" fill="none"/>`;
const glyph = (c, x, y) => `<path fill-rule="evenodd" transform="translate(${x} ${y})" d="${L[c][1]}"/>` + (c === 'O' ? hands(x + 54, y + 74, 1.05) : '');
/* the title: letters on checkered tiles, green ink a hair out of register */
let lx = 0, tiles = '', green = '', ink = '';
[...'SKAUPINGO'].forEach((c, i) => { const w = L[c][0] + 14; (i % 2 ? tiles += `<path fill="${P}" d="M${lx - 1} 0h${w + 2}v164h${-w - 2}z"/>` : green += `<path d="M${lx} 0h${w}v164h${-w}z"/>`); ink += glyph(c, lx + 7, 12); lx += w; });
const title = `<svg viewBox="0 0 ${lx} 164" preserveAspectRatio="none" aria-hidden="true"><path fill="${C}" d="M0 0h${lx}v164H0z"/>${tiles}<g fill="${G}" transform="translate(1.500 -1.500)" style="mix-blend-mode:multiply">${green}</g><g fill="${O}">${ink}</g></svg>`;

/* ---------- engraved pictograms, 40 x 40 ---------- */
const ln = (d, w = 1.6, c = O) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const facets = (x, y, R0, r0) => { let d = ''; for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180, b = a + Math.PI / 5; d += `M${x} ${y}L${(x + R0 * Math.cos(a)).toFixed(1)} ${(y + R0 * Math.sin(a)).toFixed(1)}L${(x + r0 * Math.cos(b)).toFixed(1)} ${(y + r0 * Math.sin(b)).toFixed(1)}Z`; } return d; };
const rays = (n, a, b) => Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n, c = Math.cos(t), s = Math.sin(t); return `M${(20 + a * c).toFixed(1)} ${(20 + a * s).toFixed(1)}L${(20 + b * c).toFixed(1)} ${(20 + b * s).toFixed(1)}`; }).join('');
const pic = { // circle, half circle, bar: nothing else
  coupe: () => `<path fill="${O}" d="M4 6H36A16 16 0 0 1 21.500 21.900V34H29V37H11V34H18.500V21.900A16 16 0 0 1 4 6Z"/>`,
  burst: () => `${ln(rays(16, 6, 11.5), 1.8)}${ln(rays(16, 14.5, 18), 1.8)}<circle cx="20" cy="20" r="2.600" fill="${O}"/>`,
  clock: h => `<circle cx="20" cy="20" r="17" fill="${O}"/>${ln('M20 20V7M20 20L15.600 12.400', 2.2, h)}`,
  star: h => `<path fill="${O}" d="${S(20, 21.6, 18, 6.9, 5)}"/><path fill="${h}" opacity=".42" d="${facets(20, 21.6, 18, 6.9)}"/>`,
  rocket: h => `<g transform="rotate(42 20 20)"><path fill="${O}" d="M20 0L28.500 12H11.500ZM14 12H26V26H14ZM19.100 26H20.900V41H19.100Z"/>${ln('M14 16.500H26M14 21.500H26', 1.5, h)}</g>`
};
const svgPic = (k, h) => `<svg viewBox="0 0 40 40">${pic[k](h)}</svg>`;

/* ---------- the gold side of a counter ---------- */
const gold = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="${Y}"/><path class="tf-st" fill="${YL}" d="${S(50, 50, 50, 24, 5)}"/></svg>`;

/* ---------- pile of cards, foot strip, rubber band: once per grid ---------- */
const band = `<svg viewBox="0 0 400 20" preserveAspectRatio="none"><g class="tf-b0"><path d="M4 12.500Q200 15 396 12.500" stroke="${O}" stroke-opacity=".28" stroke-width="9" fill="none"/><path d="M1 7Q120 5 230 8T399 6.500M1 11.500Q110 13.500 220 9.800T399 11.500" stroke="${YE}" stroke-width="4.800" fill="none"/><path d="M1 6.500Q120 4.500 230 7.500T399 6M1 11Q110 13 220 9.300T399 11" stroke="${Y}" stroke-width="3.900" fill="none"/></g>
<g class="tf-b1"><path class="s" d="M1 9Q200 45 399 9" stroke="${YE}"/><path class="s" d="M1 8.400Q200 43 399 8.400" stroke="${Y}"/></g></svg>`;
const extras = `<div class="tf-pile"><i style="transform:rotate(-1.500deg)"></i><i class="g" style="transform:rotate(1.200deg)"></i><i class="top"></i></div><div class="tf-sheet"></div>
<div class="tf-foot"><b>Gamlárskvöld</b><b>31.12.2026</b></div><div class="tf-pics">${['coupe', 'burst', 'clock', 'star', 'rocket'].map((k, i) => `<i>${svgPic(k, i % 2 ? G : P)}</i>`).join('')}</div><div class="tf-band">${band}</div>`;

/* ---------- the toss: sampled physics, played by the browser ---------- */
const TILT = 17, FL = 330;
/* from/to in degrees round X, h = hop 0..1, t0 = tiny tilt before take-off, T = flight, W = settling */
function path({ from, to, h, T: F, W, t0 = 40, amp = 13, z = 0, dx = 0, dy = 0, r0 = 0 }) {
  const all = t0 + F + W, f = [], s = [], n = Math.ceil(all / 15);
  for (let i = 0; i <= n; i++) { const t = i / n * all; let y = 0, rot = from, a = 0, ph = 0, k = 1;
    if (t < t0) { rot = from - 13 * Math.sin(t / t0 * Math.PI / 2); k = 1 - .04 * t / t0; }
    else if (t < t0 + F) { const p = (t - t0) / F; y = 4 * p * (1 - p) * h; rot = rm(from - 13, to, p); k = 1 + .4 * y; a = amp * p; }
    else if (W) { rot = to; const p = (t - t0 - F) / W; a = amp * (1 - p) ** 1.7; ph = p * (5 + 9 * p); y = Math.max(0, .1 * h * Math.sin(Math.min(1, p * 3.2) * Math.PI)); k = 1 + .4 * y; }
    const o = i / n, pp = Math.min(1, t / (t0 + F));
    f.push({ offset: o, transform: `translate(${(dx * pp).toFixed(2)}px,${(dy * pp - y * 46 - Math.sin(a * Math.PI / 180) * (t < t0 + F ? 0 : 12)).toFixed(2)}px) scale(${k.toFixed(3)},${(k * 1.045).toFixed(3)}) rotateX(${(TILT + a * Math.cos(ph + r0)).toFixed(2)}deg) rotateY(${(a * Math.sin(ph + r0)).toFixed(2)}deg) rotateZ(${(z * pp).toFixed(2)}deg) rotateX(${rot.toFixed(1)}deg)` });
    s.push({ offset: o, transform: `translate(${(dx + y * 9).toFixed(1)}px,${(3 + y * 26).toFixed(1)}px) scale(${(1 - .38 * y).toFixed(3)})`, opacity: +(1 - .55 * y).toFixed(3) }); }
  return { f, s, all };
}
const edge = (n, a, b) => Array.from({ length: n }, (_, i) => `<i class="e" style="transform:translateZ(${(2.6 - i * 5.2 / (n - 1)).toFixed(1)}px);background:${i < n / 2 ? a : b}"></i>`).join('');
function stopToss(b) { const o = b._tf; b._tf = null; if (!o) return; o.an.forEach(a => a.cancel()); o.el.remove(); b.style.zIndex = ''; const m = b.querySelector('.tf-m'); if (m) m.style.visibility = ''; }
function toss(b, o) {
  stopToss(b); const mk = b.children[3], txt = b.children[2], disc = b.querySelector('.tf-d'), odd = b.dataset.p === '1', cs = getComputedStyle(b), g = k => parseFloat(cs.getPropertyValue(k)) - .5;
  const z = g('--r0') * 14, dx = g('--r1') * 4, dy = g('--r2') * 3, back = o.to % 360 !== 0;
  const w = document.createElement('span'); w.className = 'tf-p'; const t = `<span class="t"></span>`;
  w.innerHTML = `<i class="sh"></i><span class="tf-3">${edge(6, odd ? GE : PE, YE)}<span class="a" style="background:${odd ? G : P}">${t}</span><span class="b">${gold}${t}</span></span>`;
  w.querySelectorAll('.t').forEach(e => { e.textContent = txt.textContent; }); mk.append(w);
  const m = mk.querySelector('.tf-m'); if (m) m.style.visibility = 'hidden';
  const q = path({ z: back || o.keep ? z : 0, dx: back || o.keep ? dx : 0, dy: back || o.keep ? dy : 0, r0: g('--r1') * 6, ...o }), op = { duration: q.all, delay: o.delay || 0, fill: 'both', easing: 'linear' }, off = [{ opacity: 0 }, { opacity: 0 }];
  b.style.zIndex = 6; const an = [w.lastChild.animate(q.f, op), w.firstChild.animate(q.s, op), txt.animate(off, { duration: q.all + (o.delay || 0) }), disc.animate(off, { duration: q.all + (o.delay || 0) })];
  const me = b._tf = { el: w, an }; return an[0].finished.then(() => { if (b._tf === me) { if (o.gone) { w.style.visibility = 'hidden'; b._tf = null; b.style.zIndex = ''; } else stopToss(b); } }).catch(() => {});
}

/* ---------- sound: hollow wood, two settling clicks, rubber ---------- */
function clack(sfx, at = 0, v = 1, k = 1) { sfx.noise({ t: .035, vol: .34 * v, f: 1700 * k, q: 3.5, type: 'bandpass', at }); sfx.tone({ f: 560 * k, to: 430 * k, t: .075, vol: .2 * v, type: 'triangle', at }); sfx.tone({ f: 1230 * k, to: 1100 * k, t: .04, vol: .07 * v, at }); }
function tock(sfx, at, v, k) { sfx.noise({ t: .018, vol: .2 * v, f: 2600 * k, q: 4, type: 'bandpass', at }); sfx.tone({ f: 880 * k, to: 760 * k, t: .035, vol: .08 * v, type: 'triangle', at }); }
function twang(sfx, at = 0) { sfx.noise({ t: .03, vol: .2, f: 2400, q: 1.5, type: 'bandpass', at }); [[172, .22, 'triangle'], [345, .1, 'triangle'], [519, .035, 'sawtooth']].forEach(([f, vol, type], i) => sfx.tone({ f: f * 1.22, to: f, t: .3 - i * .07, vol, type, at })); [.07, .13, .19].forEach((d, i) => sfx.tone({ f: 176, to: 168, t: .06, vol: .1 - i * .025, type: 'triangle', at: at + d })); }

/* ---------- gold bars that lock four in a row ---------- */
const lines = grid => { const on = [...grid.querySelectorAll('.c')].map(c => c.classList.contains('x')), o = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) for (const [a, b] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const e = c + b * 3; if (r + a * 3 > 4 || e < 0 || e > 4) continue; const l = [0, 1, 2, 3].map(i => (r + a * i) * 5 + c + b * i); if (l.every(i => on[i])) o.push(l); } return o; };
function bars(grid, play) {
  const want = lines(grid), have = new Map([...grid.querySelectorAll('.tf-bar')].map(e => [e.dataset.l, e]));
  const fresh = []; for (const l of want) { const id = l.join('-'); if (have.has(id)) { have.delete(id); continue; }
    const W = grid.clientWidth / 5, H = grid.clientHeight / 5, c = i => { const d = grid.children[i].querySelector('.tf-d'); return [(i % 5) * W + d.offsetLeft + d.offsetWidth / 2, (i / 5 | 0) * H + d.offsetTop + d.offsetHeight / 2]; }, [x1, y1] = c(l[0]), [x2, y2] = c(l[3]), d = grid.children[l[0]].querySelector('.tf-d').offsetWidth, len = Math.hypot(x2 - x1, y2 - y1) + d * .98, th = d * .32;
    const e = document.createElement('div'); e.className = 'tf-bar'; e.dataset.l = id; e.style.setProperty('--n', '1'); e.innerHTML = `<div style="left:${((x1 + x2 - len) / 2).toFixed(1)}px;top:${((y1 + y2 - th) / 2 + 2).toFixed(1)}px;width:${len.toFixed(1)}px;height:${th.toFixed(1)}px;transform:rotate(${(Math.atan2(y2 - y1, x2 - x1) * 57.2958).toFixed(2)}deg)"><i></i></div>`; grid.append(e); fresh.push(e); }
  have.forEach(e => { if (play && !calm) { const i = e.querySelector('i'); i.animate([{ transform: 'none' }, { transform: 'translateX(103%)' }], { duration: 230, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' }).finished.then(() => e.remove(), () => e.remove()); } else e.remove(); });
  if (play && !calm) fresh.forEach((e, k) => SKP.spring(e.querySelector('i'), [{ transform: 'translateX(-104%)' }, { transform: 'none' }], { stiffness: 150, damping: 21, delay: play === 2 ? 170 + k * 60 : 0 }));
}
/* the band is plucked: a bow that swings through zero and dies out */
function pluck(root) { const v = root.querySelector('.tf-band'); if (!v || calm) return; const a = v.querySelector('.tf-b0'), f = [], n = 44; for (let i = 0; i <= n; i++) { const p = i / n; let y = p < .12 ? Math.sin(p / .12 * Math.PI / 2) * -1.15 : -1.15 * Math.cos((p - .12) * 52) * Math.exp(-(p - .12) * 5.2); if (Math.abs(y) < .03) y = .03; f.push({ transform: `scaleY(${y.toFixed(3)})` }); }
  a.animate([{ opacity: 0 }, { opacity: 0 }], 780); v.querySelector('.tf-b1').animate([{ opacity: 1 }, { opacity: 1 }], 780); v.querySelectorAll('.s').forEach((s, i) => s.animate(f, { duration: 780, delay: i * 5, easing: 'linear' })); }

/* paper grain, one small tile made once */
const grain = (() => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'), d = x.createImageData(96, 96); for (let i = 0; i < d.data.length; i += 4) { const w = Math.random(), l = w > .5; d.data[i] = l ? 255 : 60; d.data[i + 1] = l ? 246 : 10; d.data[i + 2] = l ? 235 : 25; d.data[i + 3] = Math.abs(w - .5) ** 2 * 66; } x.putImageData(d, 0, 0); return c.toDataURL(); })();

const check = (p, g, s) => `conic-gradient(${g} 25%,${p} 0 50%,${g} 0 75%,${p} 0) 0 0/${s}`;

/* the printed checkerboard: green plate sits a hair off, so paper shows on one side and inks overlap on the other */
const plate = 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="288" height="336" viewBox="0 0 144 168" preserveAspectRatio="none"><path fill="${C}" d="M0 0h144v168H0z"/><path fill="${P}" d="M72 0h72v84H72zM0 84h72v84H0z"/><path fill="${G}" d="M1.200-.9h72v84h-72zM73.200 83.100h72v84h-72z"/><path fill="#1c7a4a" d="M72 0h1.200v83.100H72zM73.200 83.100H144V84H73.200zM0 84"/></svg>`) + '")';
const css = `
[data-t=tafla]{--bg:${T};--ink:${O};--accent:${Y};--accent-ink:${O};--btn:${P};--btn-ink:${O};--alt:${G};--alt-ink:${O};--sheet:${C};--sheet-ink:${O};--sheet-dim:#74404c;--field:#fffaf3;--field-ink:${O};--line:rgba(61,13,25,.18);--fd:'Sofia Sans Extra Condensed','Arial Narrow',sans-serif;--ft:'Sofia Sans Condensed','Arial Narrow',sans-serif;--cell-font:'Sofia Sans Extra Condensed',var(--tf-x,'Arial Narrow'),sans-serif;--cell-weight:800;--r:4px;--pad:14px;--gap:0px;--party:${T};--party-ink:${O};--lh:62px;--bh:18px;--ft0:24px;--gr:url(${grain})}
[data-t=tafla] #app{color:${P}}
[data-t=tafla] #decor{background:linear-gradient(#531426,${T} 60%)}
/* flat controls, all caps, one typeface */
[data-t=tafla] .pill{border-radius:4px;background:${P};color:${O};min-height:36px;height:36px;position:relative;font:800 18px/1 var(--fd);letter-spacing:.03em;text-transform:uppercase;padding:0 11px}
[data-t=tafla] .pill::after{content:'';position:absolute;inset:-6px -4px}
[data-t=tafla] .pill svg{width:18px;height:18px}
[data-t=tafla] #menub{background:${G};width:44px}
[data-t=tafla] #tag{border-radius:0;background:none;color:${Y};font:800 17px/1 var(--fd);text-transform:uppercase;letter-spacing:.08em}
[data-t=tafla] .btn{border-radius:4px;font-weight:800;font-size:23px;text-transform:uppercase;letter-spacing:.02em}
[data-t=tafla] #acts .btn{font-size:23px;min-height:50px;padding:6px 18px}
[data-t=tafla] #acts .btn.hot{font-size:27px;min-height:58px;padding:6px 20px}
[data-t=tafla] #acts .btn.alt,[data-t=tafla] .sheet .btn.alt{background:${G};color:${O}}
[data-t=tafla] #msg{color:#f8c9dc;font-size:16.5px}
[data-t=tafla] #msg b{color:${Y}}
[data-t=tafla] #msg .num{color:${Y};font-weight:800;font-size:32px}
[data-t=tafla] .logo{height:var(--lh);margin:5px 0 0;z-index:3;font-size:0;line-height:0}
[data-t=tafla] .logo svg{display:block;width:100%;height:100%;overflow:visible}
[data-t=tafla] .logo::after{content:'';position:absolute;inset:0;background:var(--gr);pointer-events:none}
/* the card */
[data-t=tafla] .board{align-items:flex-start;padding:var(--bh) 0 calc(var(--ft0) + 9px)}
[data-t=tafla] .board .grid{opacity:1}
[data-t=tafla] .tf-sheet{position:absolute;inset:0;z-index:-1;pointer-events:none;will-change:transform;background:var(--gr),${plate} 0 0/40% 40%}
[data-t=tafla] .tf-pile,[data-t=tafla] .tf-pile i{position:absolute;inset:0;pointer-events:none}
[data-t=tafla] .tf-pile{inset:calc(-6px - var(--lh) - var(--bh)) -6px calc(-1*var(--ft0));z-index:-1}
[data-t=tafla] .tf-pile i{border-radius:4px;background:${P};box-shadow:0 .8px 0 ${O},0 2px 0 ${C},0 2.800px 0 ${GE},0 4px 0 ${P},0 4.800px 0 ${O},0 6px 0 ${G},0 12px 20px rgba(18,0,5,.5)}
[data-t=tafla] .tf-pile .g{background:${G};box-shadow:0 .8px 0 ${O},0 2px 0 ${P},0 2.800px 0 ${O},0 4px 0 ${C},0 5px 5px rgba(18,0,5,.3)}
[data-t=tafla] .tf-pile .top{background:var(--gr),${C};box-shadow:0 0 0 .5px rgba(61,13,25,.45),0 .8px 0 ${O},0 2px 0 ${P},0 2.800px 0 ${O},0 4px 0 ${G},0 6px 8px rgba(18,0,5,.4)}
[data-t=tafla] .tf-foot{position:absolute;left:0;right:0;top:100%;height:24px;display:flex;justify-content:space-between;align-items:center;color:${O};font:800 13px/1 var(--fd);letter-spacing:.1em;text-transform:uppercase;pointer-events:none;font-variant-numeric:tabular-nums}
[data-t=tafla] .tf-foot b+b{margin-right:-.1em}
[data-t=tafla] .tf-pics{display:none;position:absolute;left:0;right:0;top:calc(100% + 24px);height:calc(var(--ft0) - 30px);grid-template:100%/repeat(5,1fr);pointer-events:none}
[data-t=tafla] .tf-pics i{display:grid;place-items:center;background:${P}}[data-t=tafla] .tf-pics i:nth-child(even){background:${G}}
[data-t=tafla] .tf-pics svg{height:34px;width:34px}
[data-t=tafla] .tf-band{position:absolute;left:-10px;right:-10px;top:calc(-.5*var(--bh) - 9px);height:20px;z-index:3;pointer-events:none}
[data-t=tafla] .tf-band svg{display:block;width:100%;height:100%;overflow:visible}
[data-t=tafla] .tf-b1{opacity:0}
[data-t=tafla] .tf-b1 path{fill:none;stroke-width:7px;vector-effect:non-scaling-stroke;transform-origin:200px 9px}
[data-t=tafla] .tf-b1 path+path{stroke-width:5px}
/* squares */
[data-t=tafla] .c{--d:min(calc(var(--gw)/5*.92),calc(var(--gh)/5 - 18.500px));--b:5px;z-index:2;--f:${P};--e:${PE};text-transform:uppercase}
[data-t=tafla] .c[data-p='1']{--f:${G};--e:${GE}}
[data-t=tafla] .c.pressing{z-index:5}
[data-t=tafla] .c .txt,[data-t=tafla] .bg i,[data-t=tafla] .tf-m,[data-t=tafla] .tf-p{position:absolute;inset:auto;left:calc(50% - var(--d)/2);bottom:var(--b);width:var(--d);height:var(--d);border-radius:50%}
[data-t=tafla] .c .txt{z-index:2;line-height:1;font-size:calc(var(--fs)*1.3)}
[data-t=tafla] .c .mk{z-index:1}
[data-t=tafla] .bg .n,[data-t=tafla] .c .hint{font:800 max(9.500px,calc(var(--cw,70px)*.138))/1 var(--fd);letter-spacing:.02em;font-variant-numeric:tabular-nums;border-radius:0;opacity:1}
[data-t=tafla] .bg .n{width:auto;height:auto;left:5px;top:4px;bottom:auto}
[data-t=tafla] .c .hint{left:auto;right:5px;top:4px}
[data-t=tafla] .c.e .hint{inset:auto;left:calc(50% - var(--d)/2);bottom:var(--b);width:var(--d);height:var(--d);font-size:calc(var(--cw,70px)*.185)}
[data-t=tafla] .tf-o{box-shadow:inset 0 0 0 1px ${O};transform:scale(.93)}
[data-t=tafla] .tf-d{background:var(--f);box-shadow:0 1.200px 0 var(--e),0 2.400px 0 ${YE},0 4px 4px rgba(45,0,14,.42)}
[data-t=tafla] .tf-d svg{display:none;position:absolute;inset:32%;width:36%;height:36%}
[data-t=tafla] .c.e:not(.h) .tf-d svg{display:block}
[data-t=tafla] .c.x .tf-d{visibility:hidden}
[data-t=tafla] .c.sel .bg{outline:0;background:${Y}}
/* gold side */
[data-t=tafla] .tf-m{transform:translate(calc((var(--r1) - .5)*3px),calc((var(--r2) - .5)*2px));box-shadow:0 1.200px 0 ${YE},0 2.400px 0 var(--e),0 4px 4px rgba(45,0,14,.42)}
[data-t=tafla] .tf-m svg{display:block;width:100%;height:100%;border-radius:50%;transform:rotate(calc((var(--r0) - .5)*12deg))}
[data-t=tafla] .c.x .txt{transform:translate(calc((var(--r1) - .5)*3px),calc((var(--r2) - .5)*2px)) rotate(calc((var(--r0) - .5)*12deg))}
/* flying counter */
[data-t=tafla] .tf-p{perspective:520px}
[data-t=tafla] .tf-p>*,[data-t=tafla] .tf-3>*{position:absolute;inset:0;border-radius:50%}
[data-t=tafla] .tf-3{-webkit-transform-style:preserve-3d;transform-style:preserve-3d;will-change:transform}
[data-t=tafla] .tf-p .a,[data-t=tafla] .tf-p .b{-webkit-backface-visibility:hidden;backface-visibility:hidden}
[data-t=tafla] .tf-p .a{transform:translateZ(2.800px)}
[data-t=tafla] .tf-p .b{transform:rotateX(180deg) translateZ(2.800px)}
[data-t=tafla] .tf-p .b svg{position:absolute;inset:0;width:100%;height:100%}
[data-t=tafla] .tf-p .t{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 calc(var(--fs)*1.3)/1 var(--fd);white-space:pre-line;color:${O}}
[data-t=tafla] .tf-p .sh{background:radial-gradient(closest-side,rgba(45,0,14,.55) 72%,rgba(45,0,14,0))}
/* bar */
[data-t=tafla] .tf-bar{position:absolute;inset:0;z-index:1;pointer-events:none}
[data-t=tafla] .tf-bar div{position:absolute;overflow:hidden;border-radius:2px}
[data-t=tafla] .tf-bar i{position:absolute;inset:0;background:linear-gradient(${Y} calc(100% - 2.500px),${YE} 0)}
[data-t=tafla] .tf-bar i::before{content:'';position:absolute;top:0;bottom:0;right:100%;width:60%;background:inherit}
/* sheets */
[data-t=tafla] .panel{border-radius:4px;box-shadow:0 .8px 0 ${O},0 2px 0 ${P},0 2.800px 0 ${O},0 4px 0 ${G},0 18px 34px rgba(18,0,5,.5);padding:36px 20px 18px;overflow:hidden}
[data-t=tafla] .panel::before{content:'';position:absolute;left:0;right:0;top:0;height:16px;background:${check(P, G, '16px 16px')}}
[data-t=tafla] .panel label,[data-t=tafla] .sheet h2{font-weight:800;font-size:34px;line-height:1;text-transform:uppercase}
[data-t=tafla] input[type=text]{border-width:1.500px}
[data-t=tafla] .sheet .in{border-radius:4px 4px 0 0}
[data-t=tafla] .grab{border-radius:4px 4px 0 0;background:linear-gradient(${C},${C}) 0 16px/100% 100% no-repeat,${check(P, G, '16px 16px')};height:36px;margin-bottom:-4px}
[data-t=tafla] .grab::after{top:24px;height:4px;opacity:.9;width:36px;margin-left:-18px}
[data-t=tafla] .sheet.top .in{border-radius:0 0 4px 4px;padding-bottom:34px}
[data-t=tafla] .sheet.top .in::before{content:'';position:absolute;left:0;right:0;bottom:0;height:16px;background:${check(P, G, '16px 16px')}}
[data-t=tafla] #rows .n{font-weight:800;font-size:26px;font-variant-numeric:tabular-nums}
[data-t=tafla] #rows .b .v{border-radius:3px}
[data-t=tafla] #rl li::before{font-weight:800}
[data-t=tafla] #wall button:nth-child(5n+1){font-weight:800;text-transform:uppercase}
[data-t=tafla] #who button{border-radius:4px;background:${P}}
[data-t=tafla] .sc .th{border-radius:4px}
[data-t=tafla] #cg{overflow:hidden;--lh:0px;--ft0:24px;margin:0 -18px}
[data-t=tafla] #cg .board{padding:30px 24px 56px}
/* bingo screen: everything sits on one six-column grid */
[data-t=tafla] #party .in{justify-content:flex-start;gap:0;padding:0;max-width:none}
[data-t=tafla] #pdecor .tl{position:absolute;display:grid;place-items:center;-webkit-backface-visibility:hidden;backface-visibility:hidden}
[data-t=tafla] #pdecor .tl svg{width:62%;height:62%}
[data-t=tafla] #pt{flex:none;font-size:0;line-height:0;position:relative}
[data-t=tafla] #pt span{position:absolute;display:block;-webkit-backface-visibility:hidden;backface-visibility:hidden}
[data-t=tafla] #pt svg{display:block;width:100%;height:100%}
[data-t=tafla] #pw,[data-t=tafla] #pl{flex:none;width:calc(var(--u)*6 + .5px);min-height:var(--u);display:flex;flex-direction:column;justify-content:center;font-family:var(--fd);font-weight:800;text-transform:uppercase}
[data-t=tafla] #pw{background:${O};color:${Y};font-size:min(9vw,46px);line-height:1}
[data-t=tafla] #pl{background:${C};min-height:calc(var(--u)*2);font-size:min(5.700vw,29px);line-height:1;gap:.18em}
[data-t=tafla] #pl:empty{display:none}
[data-t=tafla] #pb{flex:none;margin:0;width:calc(var(--u)*6 + .5px);max-width:none}
[data-t=tafla] #party .btn{height:var(--u);min-height:0;border-radius:0;background:${Y};color:${O};font-size:min(8vw,40px)}
[data-t=tafla] #party .btn:focus-visible{outline:2px solid ${O};outline-offset:-7px}
[data-t=tafla] .tf-r{position:absolute;left:0;top:0;border-radius:50%;will-change:transform}
[data-t=tafla] .tf-r svg{display:block;width:100%;height:100%}
@media (min-height:740px){[data-t=tafla]{--lh:76px;--ft0:84px}[data-t=tafla] .logo{margin:10px 0 0}[data-t=tafla] .tf-pics{display:grid}[data-t=tafla] #cg .tf-pics{display:none}}
@media (min-height:830px){[data-t=tafla]{--lh:92px;--ft0:104px}[data-t=tafla] .logo{margin:16px 0 0}[data-t=tafla] .tf-pics svg{height:42px;width:42px}}
@media (min-height:900px){[data-t=tafla]{--lh:110px;--ft0:146px}[data-t=tafla] .logo{margin:20px 0 0}[data-t=tafla] .tf-pics svg{height:54px;width:54px}}
@media (max-height:560px){[data-t=tafla]{--lh:0px}[data-t=tafla] .logo{height:35px;width:min(200px,52vw);margin:-40px auto 6px;left:15px}[data-t=tafla] #bar{min-height:60px}}
`;

/* poster for the picker */
const thumb = (() => { let g = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const o = (r + c) % 2, x = 14 + c * 19.2, y = 48 + r * 19.2, k = [0, 6, 12, 18, 3, 15].includes(r * 5 + c); g += `<path fill="${o ? P : G}" d="M${x} ${y}h19.300v19.300h-19.300z"/><circle cx="${x + 9.6}" cy="${y + 11}" r="8" fill="none"/><circle cx="${x + 9.6}" cy="${y + 9.9}" r="8" fill="${k ? Y : o ? G : P}"/>` + (k ? `<path fill="${YL}" d="${S(x + 9.6, y + 9.9, 8, 3.8, 5)}"/>` : ''); }
  return `<svg viewBox="0 0 124 158"><path fill="${T}" d="M0 0h124v158H0z"/><path fill="${G}" d="M12 16h100v134H12z" transform="rotate(-5 62 80)"/><path fill="${P}" d="M12 16h100v134H12z" transform="rotate(4 62 80)"/><path fill="${C}" d="M11 13h102v134H11z"/><svg x="14" y="16" width="96" height="25" viewBox="0 0 ${lx} 164" preserveAspectRatio="none">${tiles}<g fill="${G}">${green}</g><g fill="${O}">${ink}</g></svg>${g}<path d="M5 44.500Q60 47 119 44" stroke="${YE}" stroke-width="3.600" fill="none"/><path d="M5 43.800Q60 46.300 119 43.300" stroke="${Y}" stroke-width="2.600" fill="none"/></svg>`; })();

const knock = (b, k = 1) => { const i = +b.dataset.i, g = b.parentNode, x = i % 5; [[i - 5, i > 4], [i + 5, i < 20], [i - 1, x > 0], [i + 1, x < 4]].forEach(([j, ok]) => { const n = ok && g.children[j]; if (!n || n._tf) return; [n.children[0].lastChild, n.children[3].firstChild].forEach(e => e && e.animate([{ translate: '0 0' }, { translate: `0 ${-3.2 * k}px`, easing: 'cubic-bezier(.3,0,.7,0)' }, { translate: '0 0' }, { translate: `0 ${-1 * k}px` }, { translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.5,1)' })); n.children[2].animate([{ translate: '0 0' }, { translate: `0 ${-3.2 * k}px`, easing: 'cubic-bezier(.3,0,.7,0)' }, { translate: '0 0' }, { translate: `0 ${-1 * k}px` }, { translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.5,1)' }); }); };
/* sixteen even ticks that leave from the rim, never across the guess */
const ticks = (fx, b, cols, k = 1) => { const a = fx.at(b.querySelector('.tf-m') || b), R0 = a.w * .5; for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8, v = R0 * 5.2 * k; fx.burst({ x: a.x + Math.cos(t) * R0, y: a.y + Math.sin(t) * R0, n: 1, angle: t, arc: 0, spin: 0, colors: [cols[i % cols.length]], shapes: ['line'], speed: [v, v], size: 2.4, gravity: 0, drag: 7, life: .42, fade: 3 }); } };

/* measure the guesses again once the condensed font has really arrived */
let fitted = 0; const refit = () => { if (fitted || ![...document.fonts].some(f => /Sofia Sans Extra/.test(f.family) && f.status === 'loaded')) return; fitted = 1; document.documentElement.style.setProperty('--tf-x', 'Impact'); SKP._.paint(); };

SKP.theme({
  id: 'tafla', name: 'Tafla', bar: T, fonts: 'family=Sofia+Sans+Extra+Condensed:wght@800&family=Sofia+Sans+Condensed:wght@600;700;800',
  fit: { w: .55, h: .37 }, ratio: 1.28, ratioMin: .9, css, thumb, logo: title,
  decor: '',
  cell(b, { i, row, col }) {
    const o = (row + col) % 2; b.dataset.p = o; b.children[0].innerHTML = `<i class="n">${String(i + 1).padStart(2, '0')}</i><i class="tf-o"></i><i class="tf-d"><svg viewBox="0 0 40 40"><path fill="${o ? GE : PE}" d="${S(20, 21, 19, 8, 5)}"/></svg></i>`;
    if (i === 24) b.parentNode.insertAdjacentHTML('beforeend', extras);
  },
  mark: () => `<span class="tf-m">${gold}</span>`,
  stamp(b, { fx, sfx, r, grid, haptic, spring }) {
    setTimeout(() => bars(grid, 1), 560); if (calm) return;
    const land = 40 + FL, k = .94 + r(0) * .14; toss(b, { from: 0, to: 540, h: 1, T: FL, W: 330 });
    sfx.noise({ t: .05, vol: .12, f: 900, to: 2600, q: 1.2, type: 'bandpass' });
    clack(sfx, land / 1000, 1, k); tock(sfx, land / 1000 + .1, .7, k); tock(sfx, land / 1000 + .185, .4, k * 1.08);
    const my = b._tf; setTimeout(() => { if (b._tf !== my) return; haptic(12); knock(b); fx.shake(grid, 2.2); ticks(fx, b, [O, YL]); }, land);
  },
  unmark(b, { sfx, grid }) {
    queueMicrotask(() => bars(grid, 1)); if (calm) return;
    sfx.noise({ t: .04, vol: .08, f: 1400, to: 900, q: 1.2, type: 'bandpass' }); clack(sfx, .235, .5, .84); tock(sfx, .3, .3, .9);
    return toss(b, { from: 180, to: 360, h: .5, T: 210, W: 110, t0: 25, amp: 7, gone: true });
  },
  line(cells, { fx, sfx, grid, haptic, board, spring }) {
    bars(grid, 2); if (calm) return;
    cells.forEach((b, i) => { toss(b, { from: 180, to: 540, h: .72, T: 290, W: 260, t0: 30, amp: 10, delay: i * 95, keep: true }); clack(sfx, .32 + i * .095, .8, .9 + i * .12); setTimeout(() => { ticks(fx, b, [YL, C], 1.3); knock(b, .7); }, 320 + i * 95); });
    twang(sfx, .84); setTimeout(() => { pluck(board); haptic(30); fx.shake(board, 4); cells.forEach(b => spring(b, [{ transform: 'none' }, { transform: 'scale(.9)', offset: .12 }, { transform: 'none' }], { stiffness: 420, damping: 13 }));
      const a = fx.at(grid.querySelector('.tf-band')); [-1, 1].forEach(s => { for (const [n, v] of [[24, 330], [12, 190]]) fx.burst({ x: a.x + s * a.w * .36, y: a.y - 6, n, even: true, spin: 0, colors: n > 12 ? [Y, C] : [P, C], shapes: ['line'], speed: [v, v * 1.03], size: 3, gravity: 60, drag: 2.7, life: [.8, 1.05] }); }); }, 720);
  },
  enter({ app }) { bars(app.querySelector('.grid'), 0); refit(); document.fonts?.addEventListener('loadingdone', refit); },
  leave() { document.fonts?.removeEventListener('loadingdone', refit); },
  party({ fx, spring, sfx, root, decor }) {
    const W = innerWidth, H = innerHeight, t = Math.min(W, 560) / 6, pt = root.querySelector('#pt'), word = pt.textContent, inn = root.querySelector('.in'); decor.replaceChildren(); inn.style.paddingTop = ''; root.style.setProperty('--u', t + 'px');
    /* giant title, two rows of three tiles, sitting on the same grid as the wall */
    let big = [], cut = word.length > 5 ? 3 : 2; if ([...word].every(c => L[c])) {
      pt.setAttribute('aria-label', word); pt.textContent = ''; pt.style.cssText = `width:${t * 6}px;height:${t * 4}px;margin:0`;
      [word.slice(0, cut), word.slice(cut)].forEach((row, y) => { const w0 = [...row].map(c => L[c][0] + 14), sum = w0.reduce((a, b) => a + b, 0); let x = 0; [...row].forEach((c, i) => { const w = w0[i] / sum * t * 6, s = document.createElement('span'), vw = L[c][0] + 14; s.style.cssText = `left:${x.toFixed(2)}px;top:${y * 2 * t}px;width:${(w + .5).toFixed(2)}px;height:${2 * t + .5}px;background:${(i + y) % 2 ? P : Y}`; s.innerHTML = `<svg viewBox="0 0 ${vw} 160" preserveAspectRatio="none"><g fill="${O}">${glyph(c, 7, 10)}</g></svg>`; pt.append(s); big.push(s); x += w; }); });
    } else pt.style.cssText = `font-size:min(17vw,90px);line-height:1.1;background:${Y};padding:12px 18px`;
    const used = [...inn.children].reduce((a, e) => a + e.offsetHeight, 0), off = Math.max(0, Math.floor((H - used) / 2 / t + .15)), ox = (W - t * 6) / 2; inn.style.paddingTop = off * t + 'px';
    const c0 = Math.floor(-ox / t), c1 = Math.ceil((W - ox) / t), rows = Math.ceil(H / t), names = Object.keys(pic), wall = [];
    for (let y = 0; y < rows; y++) for (let x = c0; x < c1; x++) { if (big.length && x >= 0 && x < 6 && y >= off && y < off + 4) continue; const o = (x + y & 1), e = document.createElement('div'), h = (x * 7 + y * 5 + 70) % 9; e.className = 'tl'; e.style.cssText = `left:${(ox + x * t).toFixed(2)}px;top:${(y * t).toFixed(2)}px;width:${(t + .5).toFixed(2)}px;height:${(t + .5).toFixed(2)}px;background:${o ? P : G}`; if (h === 0 || h === 4) e.innerHTML = svgPic(names[(x + y * 2 + 10) % 5], o ? P : G); decor.append(e); wall.push([e, x, y]); }
    if (calm) return;
    pt.getAnimations().forEach(a => a.cancel());
    spring(root.querySelector('#pl'), [{ transform: 'perspective(500px) rotateX(-90deg)', opacity: 0 }, { transform: 'perspective(500px) rotateX(0deg)', opacity: 1 }], { stiffness: 220, damping: 17, delay: 460 }); spring(root.querySelector('#pb'), [{ transform: 'translateY(90px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 260, damping: 19, delay: 760 });
    wall.forEach(([e, x, y]) => spring(e, [{ transform: 'perspective(420px) rotateX(-92deg) scale(.86)' }, { transform: 'perspective(420px) rotateX(0deg) scale(1)' }], { stiffness: 210, damping: 15, delay: 120 + (x + (rows - y)) * 42 }));
    big.forEach((e, i) => { spring(e, [{ transform: 'perspective(620px) rotateX(-180deg) scale(.5)' }, { transform: 'perspective(620px) rotateX(0deg) scale(1)' }], { stiffness: 170, damping: 14, delay: 520 + i * 95 }); clack(sfx, .68 + i * .095, .7, .7 + i * .07); });
    for (let i = 0; i < 9; i++) tock(sfx, .16 + i * .05, .35, .8 + i * .05);
    /* counters rain, bounce on the bottom edge and roll */
    const flat = c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="${c}"/><path fill="${O}" d="${S(50, 52, 34, 13, 5)}"/></svg>`;
    for (let i = 0; i < 20; i++) { const s = t * (.72 + Math.random() * .5), r = s / 2, e = document.createElement('div'), gold1 = i % 3 === 0; e.className = 'tf-r'; e.style.width = e.style.height = s + 'px'; e.style.boxShadow = `0 2px 0 ${[YE, PE, GE][i % 3]},0 5px 7px rgba(45,0,14,.35)`; e.innerHTML = gold1 ? gold : flat([0, P, G][i % 3]); decor.append(e);
      let x = Math.random() * (W - s), y = -s - 20, vx = (Math.random() - .5) * 260, vy = 100 + Math.random() * 300, a = Math.random() * 360, tum = Math.random() * 300, vt = 500 + Math.random() * 500, hit = 0; const f = [], floor = H - s - 5, dt = 1 / 120, D = 3.1; for (let k = 0; k <= D * 120; k++) { vy += 2300 * dt; x += vx * dt; y += vy * dt; tum += vt * dt; if (y > floor) { y = floor; if (!hit) { hit = k * dt; } vy = vy > 90 ? -vy * .56 : 0; vx *= .93; vt *= .5; } if (hit && vt < 260) { vt = 0; tum += (Math.round(tum / 180) * 180 - tum) * .07; } if (hit) a += vx / r * 57.3 * dt; if (k % 4 === 0) f.push({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${a.toFixed(0)}deg) rotateY(${tum.toFixed(0)}deg)` }); }
      const delay = 900 + i * 95; e.animate(f, { duration: D * 1000, delay, fill: 'both', easing: 'linear' }); if (i % 2 === 0) clack(sfx, delay / 1000 + hit, .28, .8 + Math.random() * .5); }

    [[.2, .2], [.8, .14], [.5, .1], [.15, .45], [.86, .4]].forEach(([x, y], i) => fx.rocket({ x: W * (.3 + i * .1), y: H, tx: W * x, ty: H * y, delay: 1.1 + i * .5, colors: [C, YL, C], power: 1.15 }));
  }
});
})();
