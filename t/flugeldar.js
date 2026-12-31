/* Flugeldar: New Year's Eve over Reykjavík as a many-ink travel poster. Your squares are the windows across the street. */
(() => {
const S = window.SKP, PI = Math.PI, f = n => +n.toFixed(1), pol = (r, a) => f(r * Math.cos(a)) + ' ' + f(r * Math.sin(a));
const rng = s => () => (((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 >>> 0) ^ s >>> 13) >>> 0) / 4294967296;
const uri = (w, h, x, o = '') => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' ${o}>${x}</svg>`)}")`;
const svg = (c, v, x, o = '') => `<svg class="${c}" viewBox="${v}" ${o}>${x}</svg>`;
const ST = 'preserveAspectRatio="none"';
const INK = '#22103a', CREAM = '#fff1d6';
/* firework inks: main, second, core. All light enough for dark text on top */
const C = [['#ff5f52', '#ffa9a0', '#fff1d6'], ['#2fb5a4', '#9be5c6', '#fff1d6'], ['#ff74ae', '#ffc2d6', '#fff1d6'], ['#4a9df0', '#a9d8ff', '#fff1d6'], ['#a97cf0', '#dcc4ff', '#fff1d6'], ['#ff8427', '#ffd9a0', '#fff1d6'], ['#58b752', '#d0eb8a', '#fff1d6']];
const C2 = ['#ff8fb4', '#4a9df0', '#b98af2', '#2fb5a4', '#ff74ae', '#ff5f52', '#2fb5a4'];
const SKYC = [['#ffc545', '#ff8a3c', '#fff1d6'], ['#ff6f61', '#ffc2a8', '#ffe08a'], ['#6fdcc4', '#d6f5cf', '#ffe08a'], ['#ff86bd', '#ffd3e2', '#ffe08a'], ['#8ec9ff', '#e2f1ff', '#ffc545'], ['#c4a1ff', '#ecdcff', '#ff86bd']];

/* ---- illustrated bursts, six kinds, centre 0,0, radius R ---- */
const leaf = (r0, r1, a, w) => `M${pol(r0, a)}Q${pol(r0 + (r1 - r0) * .72, a - w)} ${pol(r1, a)}Q${pol(r0 + (r1 - r0) * .72, a + w)} ${pol(r0, a)}Z`;
const ball = (r, a, q) => { const x = r * Math.cos(a), y = r * Math.sin(a); return `M${f(x - q)} ${f(y)}a${f(q)} ${f(q)} 0 1 0 ${f(q * 2)} 0a${f(q)} ${f(q)} 0 1 0 ${f(-q * 2)} 0Z`; };
const ring = (n, fn, o = 0) => { let d = ''; for (let i = 0; i < n; i++) d += fn((i + o) / n * 2 * PI - PI / 2, i); return d; };
function burst(t, R, [a, b, c]) {
  const L = (d, col, w) => `<path class="ra" d="${d}" stroke="${col}" stroke-width="${f(w * R / 100)}"/>`, F = (d, col, k = 'pe') => `<path class="${k}" d="${d}" fill="${col}"/>`;
  switch (t % 6) {
    case 0: return F(ring(14, x => leaf(R * .34, R, x, .2)), a) + F(ring(14, x => leaf(R * .16, R * .64, x, .19), .5), b) + F(ring(7, x => ball(R * .9, x, R * .035), .25), c, 'ti') + F(ball(0, 0, R * .09), c);
    case 1: return L(ring(16, (x, i) => `M${pol(R * .16, x)}L${pol(R * (i % 2 ? .6 : .82), x)}`), b, 4.5) + F(ring(16, (x, i) => ball(R * (i % 2 ? .66 : .91), x, R * (i % 2 ? .055 : .085))), a, 'ti') + F(S.star(0, 0, R * .26, R * .1, 8), c);
    case 2: { const s = k => ring(15, x => { const X = Math.cos(x), Y = Math.sin(x); return `M0 0Q${f(X * R * .62 * k)} ${f((Y * .74 - .16) * R * k)} ${f(X * R * k)} ${f((Y * .72 + .24) * R * k)}`; }, k < 1 ? .5 : 0); return L(s(1), a, 6) + L(s(.66), b, 5) + F(ring(15, x => { const X = Math.cos(x), Y = Math.sin(x); return S.star(X * R, (Y * .72 + .24) * R, R * .085, R * .035, 4); }), c, 'ti'); }
    case 3: return F(ring(12, (x, i) => leaf(R * .1, R * (i % 2 ? .62 : 1), x, .075)), a) + F(ring(12, x => ball(R * .74, x, R * .04), .5), b, 'ti') + F(ring(12, x => leaf(R * .84, R * 1.02, x, .06), .5), b, 'ti') + F(ball(0, 0, R * .13), c);
    case 4: return L(ring(20, x => `M${pol(R * .74, x)}L${pol(R * .97, x)}`), a, 8) + L(ring(20, x => `M${pol(R * .46, x)}L${pol(R * .62, x)}`, .5), b, 7) + L(ring(10, x => `M${pol(R * .2, x)}L${pol(R * .36, x)}`), a, 7) + F(ball(0, 0, R * .08), c);
    default: return L(ring(11, x => `M${pol(R * .24, x)}L${pol(R * .7, x)}`), b, 4) + F(ring(11, x => { const p = pol(R * .87, x).split(' '); return S.star(+p[0], +p[1], R * .15, R * .055, 4); }), a, 'ti') + F(ring(11, x => ball(R * .5, x, R * .035), .5), a) + F(S.star(0, 0, R * .2, R * .08, 5), c);
  }
}
/* a burst that opens, hangs and falls apart. Returns the last animation */
function bloom(el, o = {}) {
  const { spring } = S, d = o.delay || 0, out = o.out ?? 420, G = { delay: d, stiffness: o.k || 300, damping: o.c || 15 };
  spring(el, [{ transform: 'scale(.08)' }, { transform: 'none' }], G);
  el.querySelectorAll('.ra').forEach(p => { spring(p, [{ strokeDashoffset: 130 }, { strokeDashoffset: 0 }], { ...G, damping: 24 }); });
  el.querySelectorAll('.ti').forEach(p => spring(p, [{ transform: 'scale(.3)' }, { transform: 'none' }], { ...G, delay: d + 50, damping: 11 }));
  if (o.keep) return el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 40, delay: d, fill: 'backwards' });
  el.querySelectorAll('.pe').forEach(p => p.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.1) translateY(5px)', opacity: 0 }], { duration: out * .8, delay: d + out * .9, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }));
  return el.animate([{ opacity: 0 }, { opacity: 1, offset: .02 }, { opacity: 1, offset: .55 }, { opacity: 0 }], { duration: out * 2, delay: d, easing: 'cubic-bezier(.3,0,.7,1)', fill: 'both' });
}

/* ---- people ---- */
const spark = (x, y, r = 5, c = '#ffe08a') => `<g class="spk"><path d="${S.star(x, y, r, r * .3, 8)}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${f(r * .3)}" fill="#fff"/></g>`;
function guy(x, y, s, o) { const c = o.c, [lx, ly] = o.l || [-6, -9], [rx, ry] = o.r || [6, -9];
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-1.900-7V0M1.900-7V0" stroke="${o.leg || INK}" stroke-width="2.700" stroke-linecap="round"/><path d="M-3-15.500L${lx} ${ly}M3-15.500L${rx} ${ry}" stroke="${c}" stroke-width="2.500" stroke-linecap="round"/><path d="M-4.500-5.500Q-5-16-2.500-17.500H2.500Q5-16 4.500-5.500Z" fill="${c}"/><circle cy="-20.400" r="3" fill="${o.f || '#f2b48f'}"/>${o.p ? `<path d="M-2.800-22L.6-30 3-21.800Z" fill="${o.h}"/><circle cx=".6" cy="-30" r="1.200" fill="${CREAM}"/>` : `<path d="M-3.300-20.600a3.300 3.700 0 0 1 6.600 0Z" fill="${o.h}"/><circle cy="-24.600" r="1.300" fill="${CREAM}"/>`}${o.sl ? `<path d="M${lx} ${ly}l-1.500-4" stroke="#fff" stroke-width=".7"/>` + spark(lx - 1.8, ly - 5) : ''}${o.sr ? `<path d="M${rx} ${ry}l1.500-4" stroke="#fff" stroke-width=".7"/>` + spark(rx + 1.8, ry - 5) : ''}</g>`; }

/* ---- the sky: flat layers with sponged edges ---- */
const BAND = [[-262, '#231a66'], [-206, '#2a2a80'], [-154, '#2a4596'], [-106, '#22699f'], [-66, '#2a93a0'], [-34, '#7cc4a4']];
function band(y, c, k, R) { let d = `M-1400 ${y}`; for (let x = -1400; x < 1400; x += 100) d += `q25 ${f(-9 - R() * 9)} 50 ${f(-2 + R() * 4)}t50 0`; let s = ''; for (let i = 0; i < k; i++) { const q = R() ** 2.2; s += `M${f(-330 + R() * 660)} ${f(y - 7 - q * 40)}h0`; } return `<path d="${d}V16H-1400Z" fill="${c}"/><path d="${s}" stroke="${c}" stroke-width="1.700" stroke-linecap="round"/>`; }
const skyArt = (() => { const R = rng(7); return BAND.map(b => band(b[0], b[1], 150, R)).join(''); })();

/* ---- the town ---- */
const SNOW = '#d9dcfb', SNOW2 = '#aab0ea';
function house(x, w, h, rh, c, lit) { const y = -h, m = x + w / 2; let g = `<path d="M${x} 6V${y}L${m} ${y - rh}L${x + w} ${y}V6Z" fill="${c}"/><path d="M${m} ${y - rh}L${x + w} ${y}V6H${m}Z" fill="#1a1450" opacity=".22"/><path d="M${x - 2.500} ${y + 1.500}L${m} ${y - rh - 1}L${x + w + 2.500} ${y + 1.500}" fill="none" stroke="${SNOW}" stroke-width="4.200" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (let i = 0; i < 2; i++) for (let j = 0; j * 11 < h - 8; j++) { const on = lit >> (i + j * 2) & 1; g += `<path d="M${f(x + w * (.2 + i * .38))} ${y + 4 + j * 11}h${f(w * .22)}v6h${f(-w * .22)}z" fill="${on ? '#ffd15c' : '#1c1a56'}"/>`; } return g; }
function long(x, w, h, rh, c, lit) { let g = `<path d="M${x} 6V${-h}H${x + w}V6Z" fill="${c}"/><path d="M${x - 3} ${-h + 1}L${x + 5} ${-h - rh}H${x + w - 5}L${x + w + 3} ${-h + 1}q-6 4-11 0t-12 1-13-1-12 1z" fill="${SNOW}"/><path d="M${x + 5} ${-h - rh}l-8 ${rh + 1}q5 3 9 0l6 ${-rh - 1}z" fill="${SNOW2}"/>`; for (let i = 0, n = w / 11 | 0; i < n; i++) g += `<path d="M${f(x + 4 + i * (w - 5) / n)} ${-h + 7}h5.500v7h-5.500z" fill="${lit >> i & 1 ? '#ffd15c' : '#1c1a56'}"/>`; return g; }
const row = () => long(-212, 44, 24, 13, '#c23b52', 5) + house(-170, 24, 32, 13, '#e79a3b', 6) + long(-144, 36, 20, 12, '#2f8d8f', 2) + house(-106, 25, 27, 14, '#d95f84', 9) + long(-79, 48, 25, 12, '#4a57b8', 10) + house(-30, 23, 34, 13, '#efd9b4', 2) + long(-6, 42, 19, 13, '#d4543f', 4) + house(38, 26, 26, 14, '#36947a', 6) + long(66, 46, 23, 12, '#8c4aa6', 9) + house(114, 24, 33, 13, '#e5702f', 5) + long(140, 38, 22, 13, '#3f79b8', 2) + house(180, 27, 28, 14, '#c23b52', 6);
function church() { const X = 92, B = -26; let g = `<path d="M-20 0Q40 ${B - 4} ${X} ${B - 4}T210 0Z" fill="#8f97e0"/><path d="M${X + 10} ${B}h46v-20l-6-9h-40z" fill="#8f8bd0"/><path d="M${X + 6} ${B - 28}h45l5 8h-50z" fill="${SNOW}"/>`;
  const H = [74, 56, 43, 33, 25, 19, 14]; for (let i = H.length - 1; i > 0; i--) for (const s of [-1, 1]) { const x = X + s * (4 + i * 5) - 2.500; g += `<path d="M${x} ${B}V${B - H[i]}l2.500-3.500 2.500 3.500V${B}z" fill="${s < 0 ? (i % 2 ? '#ffc6a0' : '#f3a58f') : (i % 2 ? '#b9a5de' : '#a08fd2')}"/>`; }
  return g + `<path d="M${X - 6.500} ${B}V${B - 74}l3-4v-9l3.500-13 3.500 13v9l3 4V${B}z" fill="#ffdcb4"/><path d="M${X} ${B - 100}l3.500 13v9l3 4V${B}H${X}z" fill="#cdb2e2"/><path d="M${X} ${B - 107}v9m-2.500-6h5" stroke="${CREAM}" stroke-width="1.400"/><path d="M${X - 2.800} ${B}v-46q2.800-7 5.600 0v46z" fill="#ffb03e"/><path d="M${X - 2.800} ${B - 10}h5.600m-5.600-10h5.600m-5.600-10h5.600M${X} ${B}v-48" stroke="#a2466f" stroke-width=".8"/><path d="M${X - 2} ${B - 62}h4m-4-5h4" stroke="#6b4aa0" stroke-width="1.500"/>`; }
const mountain = `<path d="M-330-12L-262-46-214-58-150-63-96-61-40-64 6-57 40-42 96-30 170-12Z" fill="#3a3f9c"/><path d="M-262-46L-214-58-150-63-96-61-40-64 6-57 30-46 12-50-4-38-18-51-40-40-58-52-78-34-96-50-122-38-140-53-166-34-184-50-214-38-232-49Z" fill="#a9b4f0"/><path d="M-40-64L6-57 30-46 12-50-4-38-18-51Z" fill="#dfe3ff"/><path d="M-700-14H700V20H-700Z" fill="#205a94"/><path d="M-90-9h40m14 3h52m-30-6h22m60 6h34" stroke="#7cc4c4" stroke-width="1.500" stroke-linecap="round"/>`;
function fire() { const R = rng(21), X = -118, Y = -22; const blob = (r, c) => `<path d="M${ring(18, a => { const q = r * (.93 + R() * .12); return 'L' + f(X + q * Math.cos(a)) + ' ' + f(Y + q * .86 * Math.sin(a)); }).slice(1)}Z" fill="${c}"/>`; let dots = ''; for (let i = 0; i < 190; i++) { const a = PI + R() * PI, r = 84 + R() ** 1.8 * 50; dots += `M${f(X + r * Math.cos(a))} ${f(Y + r * .86 * Math.sin(a))}h0`; }
  const pf = [...Array(17)].map((_, i) => { const t = i / 16, q = 10 + Math.sin(t * 2.7) * 17; return [-108 + t * 190 + (R() - .5) * 12, -58 - Math.sin(t * 1.5) * 84 + (R() - .5) * 17, q * (.8 + R() * .4)]; }), cl = (dx, dy, k, c, n = 17) => pf.slice(0, n).map(p => `<circle cx="${f(p[0] + dx * p[2])}" cy="${f(p[1] + dy * p[2])}" r="${f(p[2] * k)}" fill="${c}"/>`).join('');
  return blob(84, '#8a4c9e') + `<path d="${dots}" stroke="#8a4c9e" stroke-width="1.900" stroke-linecap="round"/>` + blob(66, '#cf5684') + blob(48, '#f5794f') + blob(31, '#ffb545') + cl(0, 0, 1, '#4b3a92') + cl(-.1, .26, .84, '#8d4a9c', 15) + cl(-.14, .5, .66, '#d85c86', 11) + cl(-.12, .74, .46, '#ff935c', 7) + `<path class="fl1" d="M-137-18c-3-14 5-17 4-28 7 5 8 11 7 15 3-6 5-13 3-24 10 8 14 18 11 27 3-2 5-5 5-10 7 9 4 17 0 21z" fill="#ff6a3a"/><path d="M-130-18c-1-8 4-11 5-18 5 5 5 9 5 12 2-2 3-5 3-8 5 6 4 11 2 15z" fill="#ffe27a"/>`; }
const city = `<g>${mountain}</g><g>${fire()}</g><path d="M-700-7H700V40H-700Z" fill="#2b2f86"/>${church()}<g transform="translate(-20 -9) scale(.86)" opacity=".55">${row()}</g>${row()}<g transform="translate(424)">${row()}</g><g transform="translate(-424)">${row()}</g>`;

/* the roof of our building, with a few people and a cat on it */
const roof = `<path d="M10 62L26 42H374L390 62Z" fill="#2a5f86"/><path d="${[...Array(28)].map((_, i) => `M${30 + i * 12.600} 42L${f(17 + i * 13.600)} 62`).join('')}" stroke="#1f4a72" stroke-width="1.600"/><g class="ppl">${guy(118, 40, 1, { c: '#ffb23e', h: '#e2434a', l: [-7, -22], sl: 1 })}${guy(134, 40, .74, { c: '#ff7f9f', h: '#4fc3b0', r: [7, -21], sr: 1 })}${guy(196, 39, 1.04, { c: '#4fc3b0', h: '#ffc545', p: 1, r: [7, -23], sr: 1, l: [-8, -13] })}${guy(212, 39, .98, { c: '#e2434a', h: '#f7e3c3', l: [-7, -10], r: [8, -20] })}${guy(268, 40, .96, { c: '#8f7af0', h: '#ff7f9f', l: [-7, -22], sl: 1 })}</g><path d="M292 44V22h20v22z" fill="#a03a4c"/><path d="M292 29h20m-20 7h20" stroke="#7c2741" stroke-width="1.400"/><path d="M289 23q0-6 6-6h14q6 0 6 6z" fill="${SNOW}"/><path d="M52 44V14M40 18H64M43 24H61M46 30H58" stroke="#c7b6e6" stroke-width="1.700" stroke-linecap="round"/><path d="M345 40c-1-6 2-8 3.500-9l-.5-5 2.500 2.300h3l2.500-2.300-.4 5c3 2 4 5 3.400 9z" fill="${INK}"/><path d="M358 39c5 0 4-6 2-8" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12 60C14 48 24 38 38 40S62 37 84 40 128 37 150 40 206 37 236 40 292 38 318 41 352 37 364 40 386 48 388 60C382 66 376 53 368 55S356 62 346 56 326 52 316 57 298 62 288 55 258 53 246 57 226 61 214 55 190 53 178 58 158 60 148 55 120 53 110 57 90 61 78 55 50 53 42 57 20 66 12 60Z" fill="${SNOW}"/><path d="M16 58C20 50 30 47 42 48S70 46 90 48 130 46 152 48 206 46 236 48 292 47 318 49 350 46 362 48 380 52 384 58C378 61 374 52 368 54S356 61 346 55 326 51 316 56 298 61 288 54 258 52 246 56 226 60 214 54 190 52 178 57 158 59 148 54 120 52 110 56 90 60 78 54 50 52 42 56 20 63 16 58Z" fill="${SNOW2}"/><path d="M6 61H394V70H6Z" fill="#f4dcb9"/><path d="M6 67H394V70H6Z" fill="#c99b8e"/>`;

/* ---- windows ---- */
const curt = (k, a, b) => ['', `<path d="M0 0H26C25 40 20 62 4 76V100H0Z" fill="${a}"/><path d="M8 0C9 40 7 60 0 72V60C4 40 4 20 4 0ZM18 0C18 34 14 54 6 68 11 46 13 24 13 0Z" fill="${b}"/><path d="M100 0H74C75 40 80 62 96 76V100H100Z" fill="${a}"/><path d="M92 0C91 40 93 60 100 72V60C96 40 96 20 96 0ZM82 0C82 34 86 54 94 68 89 46 87 24 87 0Z" fill="${b}"/>`, `<path d="M0 0H100V12Q90 24 80 12 70 24 60 12 50 24 40 12 30 24 20 12 10 24 0 12Z" fill="${a}"/><path d="M0 5H100M10 0V16M30 0V16M50 0V16M70 0V16M90 0V16" stroke="${b}" stroke-width="2"/>`, `<path d="M0 0H100V22H0Z" fill="${a}"/><path d="M0 7H100M0 14H100M0 21H100" stroke="${b}" stroke-width="2.500"/><path d="M50 22V34" stroke="${a}" stroke-width="2"/>`, `<path d="M0 0H36C34 30 22 50 3 62V100H0Z" fill="${a}"/><path d="M10 0C10 28 6 44 0 54V40C4 28 4 14 4 0ZM25 0C23 26 16 42 6 54 14 36 18 18 18 0Z" fill="${b}"/>`][k];
const IT = [
  `<path d="M10 40c-2-12 3-17 6-19l-1-9 5 5h4l5-5-1 9c4 3 7 9 6 19z" fill="#4a52ad"/><path d="M33 38c7 0 6-9 2-11" stroke="#4a52ad" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 22.500h0M25.500 22.500h0" stroke="#ffd15c" stroke-width="2.600" stroke-linecap="round"/>`,
  `<path d="M20 29C18 18 10 15 5 16c2 8 8 11 15 13C19 16 22 9 26 5c4 8 1 17-6 24 4-8 10-10 16-9-3 7-9 9-16 9" fill="#2f7f8f"/><path d="M12 28h16l-2 12H14z" fill="#b0506e"/>`,
  `<path d="M9 40V24c0-4 3-5 3-9V8h5v7c0 4 3 5 3 9v16z" fill="#2f7f8f"/><path d="M9 27h11v8H9zM12 8h5v5h-5z" fill="#d79a45"/><path d="M27 23h8c0 6-1 8-3 9v5h3v3h-8v-3h3v-5c-2-1-3-3-3-9z" fill="#7d86dc"/>`,
  `<path d="M2 40H38V37H2ZM5 37V31M10 37V27M15 37V23M20 37V19M25 37V23M30 37V27M35 37V31" stroke="#8a5a7a" stroke-width="2.200" fill="#8a5a7a"/><path d="M5 27h0M10 23h0M15 19h0M20 15h0M25 19h0M30 23h0M35 27h0" stroke="#ffd98a" stroke-width="3.800" stroke-linecap="round"/>`,
  `<path d="M20 4L30 19H26L34 30H6L14 19H10Z" fill="#2f7f8f"/><path d="M17 30h6v10h-6z" fill="#8a5a7a"/><path d="M20 13h0M15 24h0M25 25h0" stroke="#ff8f7a" stroke-width="3.400" stroke-linecap="round"/><path d="${S.star(20, 4, 5, 2, 5)}" fill="#ffd15c"/>`,
  `<path d="M6 34H30V40H6ZM9 28H33V34H9Z" fill="#b0506e"/><path d="M9 28H33V34H9Z" fill="#4a52ad"/><path d="M14 18H25V28H14Z" fill="#7d86dc"/><path d="M25 20q5 0 5 3t-5 3" stroke="#7d86dc" stroke-width="2" fill="none"/>`];
const STAR = `<path d="M20 0V10" stroke="#c9a08a" stroke-width="1.200"/><path d="${S.star(20, 24, 15, 6, 7)}" fill="#ff9a4a"/><path d="${S.star(20, 24, 15, 1, 7)}" fill="#ffd98a"/>`;
/* who is at the party: one silhouette per window. A = second ink, H = hat ink */
const SIL = (A, H) => { const B = d => `<path d="${d}" fill="${A}"/>`, K = (d, w = 5, c = A) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, hat = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-7 1L0-16 7 1Q0 4-7 1Z" fill="${H}"/><path d="M-4.500-5L4-6.500M-2.500-10L2-10.700" stroke="${CREAM}" stroke-width="1.700"/><circle cy="-16" r="2.700" fill="${CREAM}"/></g>`, fl = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-4-14H4L3-4Q0 0-3-4ZM-.9-2H.9V6H-.9ZM-3.500 6H3.500V7.600H-3.500Z" fill="${CREAM}"/><path d="M-3.600-9.500H3.600L3-4Q0 0-3-4Z" fill="${H}"/></g>`, head = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${A}"/>`, bod = x => B(`M${x - 14} 52C${x - 14} 38 ${x - 7} 34 ${x} 34S${x + 14} 38 ${x + 14} 52Z`);
  return [head(20, 24) + bod(20) + K('M29 41L42 27') + fl(44, 21, 12), head(30, 26) + bod(30) + K('M19 43L9 25M41 43L51 25') + hat(30, 20, 8),
    B('M20 52C18 40 22 36 26 35L22 20 27 24H34L39 20 37 32C42 36 42 44 40 52Z') + K('M24 40L12 29M38 40L50 31', 4.5) + K('M40 50C52 50 54 42 49 38', 3.5) + hat(30.5, 23, -6) + K('M27.500 29h0M34 29h0', 2.4, CREAM), K('M0 54L19 34', 7) + K('M60 54L41 34', 7) + fl(22, 27, 16) + fl(38, 27, -16) + K('M30 8V3M22 9L19 5M38 9L41 5', 2, H),
    head(20, 24) + bod(20) + B('M27 25L42 21V32Z') + K('M42 26.500H50a4 4 0 1 1-3.500 5.500', 3, H) + hat(19, 18, -10), head(34, 25) + head(34, 13.5, 5) + bod(34) + K('M23 42L13 30') + fl(11, 24, -10) + K('M31 25h0M38 25h0', 2.6, CREAM),
    B('M16 52C16 38 22 36 24 33 17 28 17 20 20 17H40C43 20 43 28 36 33 38 36 44 38 44 52Z') + B('M20 17C12 17 11 27 14 32 19 31 21 25 22 19ZM40 17C48 17 49 27 46 32 41 31 39 25 38 19Z') + K('M26 24h0M34 24h0M30 29h0', 2.8, CREAM) + hat(30, 18, 5), head(20, 26, 7) + head(38, 22, 8) + bod(20) + bod(38) + K('M46 40L54 24') + K('M10 42L4 28', 4.5) + hat(38, 16, 10),
    B('M22 52V34C22 28 27 27 27 21V16H34V21C34 27 39 28 39 34V52Z') + `<path d="M22 36H39V46H22Z" fill="${CREAM}"/><path d="M28 1h5v6h-5z" fill="${H}" transform="rotate(14 30 4)"/>` + K('M30.500 13V11M25 13C21 10 18 12 16 16M36 13C40 10 43 12 45 16', 2.6, H)]; };

/* ---- the finished mark ---- */
const pickC = (i, r) => C[(i % 5 + (i / 5 | 0) * 2 + (r(3) * 3 | 0)) % C.length], where = r => [r(4) < .5 ? 24 + r(0) * 8 : 68 + r(0) * 8, 24 + r(1) * 8];
function mark({ i, r }) {
  const c = pickC(i, r), [x, y] = where(r), side = x > 50, t = r(5) * 6 | 0, s = SIL('#e06a22', c[0])[(i * 4 + (r(6) * 9 | 0)) % 9];
  return `<i class="lit"><svg class="lc" viewBox="0 0 100 100" ${ST}>${curt(i % 4 === 3 ? 4 : 1, '#ffab3a', '#f58e2c')}</svg></i>`
    + svg('bst', '-50 -50 100 100', burst(t, 49, [c[0], C2[C.indexOf(c)], CREAM]), `style="left:${f(x)}%;top:${f(y)}%;rotate:${f(r(2) * 60 - 30)}deg"`)
    + `<i class="pit">${svg('sil', '0 0 60 52', s, `style="${side ? 'left' : 'right'}:${f(1 + r(7) * 10)}%"`)}</i><i class="tb"></i><i class="sa l"></i><i class="sa r"></i>`
    + svg('stm', '0 0 70 26', `<path d="M10 0c-5 6 5 8 0 14s4 7 1 11" stroke="${c[0]}"/><path d="M29 0c4 5-4 7 0 12s-2 5 0 8" stroke="#2fb5a4"/><path d="M58 0c-5 6 5 8 0 14s4 6 0 10" stroke="#ff74ae"/><path d="M44 0c4 4-3 6 0 10" stroke="#ffc545"/>`)
    + `<i class="tr" style="left:${f(x)}%"></i>` + svg('rk', '0 0 12 34', `<path d="M6 16V33" stroke="${CREAM}" stroke-width="1.600"/><path d="M1.500 7H10.500V20H1.500Z" fill="${c[0]}"/><path d="M1.500 11H10.500V14H1.500Z" fill="${CREAM}"/><path d="M0 8L6 0 12 8Z" fill="#ffc545"/><path d="M3 20h6l-3 9z" fill="#ffe08a"/>`, `style="left:${f(x)}%"`)
    + svg('big', '-100 -100 200 200', burst(t, 96, c), `style="left:${f(x)}%;top:${f(y)}%"`)
    + svg('smk', '0 0 30 60', `<path d="M15 58C6 48 24 42 15 32S8 18 16 6" stroke="#c9ccf6" stroke-width="5"/><path d="M19 58C12 50 27 44 20 34" stroke="#9ca0de" stroke-width="3"/>`);
}

/* ---- sound ---- */
const whistle = (at = 0, v = .022, t = .15) => S.sfx.tone({ f: 760, to: 2100, t, vol: v, at });
const pop = (at = 0, v = 1) => { S.sfx.noise({ t: .13, vol: .2 * v, f: 760, to: 110, at }); S.sfx.tone({ f: 150, to: 58, t: .13, vol: .14 * v, at }); };
const crackle = (at = 0, n = 6, v = 1) => { for (let k = 0; k < n; k++) S.sfx.noise({ t: .018, vol: (.05 + Math.random() * .05) * v, f: 3200 + Math.random() * 2600, type: 'bandpass', q: 1.2, at: at + k * .032 + Math.random() * .02 }); };

const halo = (c, w) => `${w}px 0 ${c},-${w}px 0 ${c},0 ${w}px ${c},0 -${w}px ${c}`, DARK = halo('#1b1e5c', 1.5), LIT = halo('#ffdf85', 1.3);
const T0 = 150, OPEN = s => `perspective(320px) rotateY(${s * 104}deg)`;
let hold = [], timers = [], ro = null, dec = null;
const later = (t, fn) => timers.push(setTimeout(fn, t));
function openWindows(cells, d0 = 0) {
  const { spring, fx } = S; cells.forEach((b, k) => { const d = d0 + k * 95, q = s => b.querySelector(s); if (!q('.sa')) return;
    spring(q('.sa.l'), [{ transform: OPEN(0), opacity: 1 }, { transform: OPEN(-1), opacity: 1 }], { stiffness: 210, damping: 12, delay: d }); spring(q('.sa.r'), [{ transform: OPEN(0), opacity: 1 }, { transform: OPEN(1), opacity: 1 }], { stiffness: 210, damping: 11, delay: d + 25 });
    spring(q('.stm'), [{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'none', opacity: 1 }], { stiffness: 220, damping: 10, delay: d + 130 }); spring(q('.sil'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-26%)', offset: .3 }, { transform: 'none' }], { stiffness: 240, damping: 12, delay: d + 100 });
    S.sfx.noise({ t: .07, vol: .12, f: 900, at: d / 1000 }); S.sfx.noise({ t: .16, vol: .05, f: 2600, to: 900, type: 'bandpass', at: d / 1000 + .05 });
    later(d + 90, () => { const a = fx.at(b), o = { x: a.x, y: a.y, colors: ['#ff5f52', '#2fb5a4', '#ff74ae', '#4a9df0', '#ffc545', CREAM], gravity: 460, drag: 2.4 }; for (const s of [-1, 1]) fx.burst({ ...o, x: a.x + s * a.w * .25, n: 9, angle: -PI / 2 + s * .55, arc: 1, speed: [230, 480], shapes: ['curl', 'curl', 'strip'], size: [5, 8], life: [1.1, 1.7], flip: true }); }); }); }
/* the willow that fills the sky behind the building */
function willow(dec) { const w = dec?.querySelector('.wf'); if (!w || S.calm) return; const by = parseFloat(dec.style.getPropertyValue('--by')) || 160, y = Math.max(54, by * .44), R = rng(5); let a = '', b = '', e = '';
  for (let i = 0; i < 34; i++) { const an = i / 34 * 2 * PI, q = i % 2 ? 1 : .68, X = Math.cos(an) * 215 * q, Y = Math.sin(an) * 78 * q, dr = 90 + R() * 120, d = `M0 0Q${f(X * .72)} ${f(Y - 58)} ${f(X)} ${f(Y + dr)}`; i % 2 ? a += d : b += d; e += S.star(X, Y + dr, 5, 1.8, 4); }
  w.innerHTML = `<div class="sf"></div>` + svg('up', '-10 0 20 300', '<path d="M0 300V0" stroke="#ffe9b0" stroke-width="4" stroke-linecap="round" stroke-dasharray="70 900"/>', `style="top:${f(y)}px"`) + svg('wl', '-280 -200 560 560', `<g fill="none" stroke-linecap="round"><path class="ra" d="${a}" stroke="#ffc545" stroke-width="4"/><path class="ra" d="${b}" stroke="#ff8a3c" stroke-width="3.200"/></g><path class="ti" d="${e}" fill="${CREAM}"/><path d="${S.star(0, 0, 34, 9, 10)}" fill="${CREAM}"/>`, `style="top:${f(y)}px"`);
  const [sf, up, wl] = w.children; up.firstChild.animate([{ strokeDashoffset: -300 }, { strokeDashoffset: 90 }], { duration: 340, easing: 'cubic-bezier(.2,.5,.5,1)', fill: 'both' }); whistle(0, .03, .32);
  const D = 330; sf.animate([{ opacity: 0 }, { opacity: .8, offset: .06 }, { opacity: .3, offset: .3 }, { opacity: 0 }], { duration: 1700, delay: D, easing: 'cubic-bezier(.3,0,.6,1)', fill: 'both' });
  S.spring(wl, [{ transform: 'scale(.1)' }, { transform: 'none' }], { stiffness: 90, damping: 12, delay: D }); wl.querySelectorAll('.ra').forEach(p => S.spring(p, [{ strokeDashoffset: 340 }, { strokeDashoffset: 0 }], { stiffness: 38, damping: 11, delay: D })); S.spring(wl.querySelector('.ti'), [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'none' }], { stiffness: 70, damping: 12, delay: D + 90 });
  pop(D / 1000, 1.5); S.sfx.noise({ t: .7, vol: .12, f: 300, to: 60, at: D / 1000 }); crackle(D / 1000 + .25, 16, .8);
  later(D, () => { S.fx.shake(dec, 4); S.fx.burst({ x: innerWidth / 2, y, n: 46, even: true, colors: ['#ffc545', '#ffe9b0', '#ff8a3c'], shapes: ['line'], size: [2, 3], speed: [190, 430], gravity: 170, drag: 1.5, life: [1.3, 2.2], spin: 0 }); });
  wl.animate([{ opacity: 0 }, { opacity: 1, offset: .02 }, { opacity: 1, offset: .5 }, { opacity: 0, translate: '0 34px' }], { duration: 3800, delay: D, easing: 'cubic-bezier(.4,0,.7,1)', fill: 'both' }).finished.then(() => w.replaceChildren(), () => {}); }

/* ---- party ---- */
const JC = ['#1a0f42', '#241656'], crowd = (() => { const R = rng(99); let g = ''; for (let q = 0; q < 2; q++) for (let i = 0; i < 9 - q; i++) { const x = 12 + i * 50 + q * 26 + R() * 10, s = q ? 3.1 : 2.5, u = R() < .55; g += `<g class="j">${guy(f(x), q ? 166 : 134, s + R() * .3, { c: JC[1 - q], f: JC[1 - q], leg: JC[1 - q], h: ['#ff5f52', '#ffc545', '#2fb5a4', '#ff74ae', '#4a9df0'][(i + q * 2) % 5], p: R() < .5, l: u ? [-8, -23] : [-7, -9], r: R() < .7 ? [8, -23] : [7, -10], sr: (i + q) % 3 === 1 })}</g>`; } return g; })();
const PSKY = ['#2a1f74', '#8c1f5e', '#125d80', '#a83238', '#23469c', '#58268e'];
function stopShow() { timers.forEach(clearTimeout); timers = []; }
function party({ fx, spring, sfx, root, decor, calm }) {
  stopShow(); const W = innerWidth, H = innerHeight, pf = decor.querySelector('.pf'), ps = decor.querySelector('.ps'), js = [...decor.querySelectorAll('.j')], pt = root.querySelector('#pt'); if (!pf) return; pf.replaceChildren(); ps.replaceChildren(); ps.style.background = PSKY[0];
  const put = (x, y, w, t, c, o) => { pf.insertAdjacentHTML('beforeend', svg('pb', '-100 -100 200 200', burst(t, 96, c), `style="left:${f(x)}px;top:${f(y)}px;width:${f(w)}px;rotate:${x * 7 % 50 | 0}deg"`)); const e = pf.lastChild; if (!calm) { const a = bloom(e, o); if (!o.keep) a.finished.then(() => e.remove(), () => {}); } return e; };
  const stay = [[.17, .1, 158], [.86, .15, 176], [.5, .035, 124], [.03, .4, 128], [.98, .47, 138]]; if (calm) { stay.forEach((s, i) => put(W * s[0], H * s[1], s[2], i, SKYC[i])); return; }
  let n = 0; const shot = (t, X, Y, w, keep, sky) => { const k = n++, c = SKYC[k % 6], x = W * X, y = H * Y, x0 = W * (.5 + (X - .5) * .5), y0 = H - 120, L = Math.hypot(x - x0, y - y0), fly = 380;
    later(t - fly, () => { if (!root.open) return; pf.insertAdjacentHTML('beforeend', `<svg class="tl"><path d="M${f(x0)} ${f(y0)}Q${f(x0)} ${f((y + y0) / 2)} ${f(x)} ${f(y)}" stroke="${c[0]}" stroke-dasharray="${f(L * .3)} ${f(L * 2)}"/></svg>`); const e = pf.lastChild; e.firstChild.animate([{ strokeDashoffset: L * .3 }, { strokeDashoffset: -L * 1.04 }], { duration: fly + 90, easing: 'cubic-bezier(.2,.5,.6,1)', fill: 'both' }).finished.then(() => e.remove(), () => {}); whistle(0, .014, .34); });
    later(t, () => { if (!root.open) return; put(x, y, w, k, c, { keep, out: 620, k: 190, c: 13 }); fx.burst({ x, y, n: 18, even: true, colors: c, shapes: ['line', 'dot'], size: [2, 3.4], speed: [w * 1.1, w * 2.6], gravity: 190, drag: 2, life: [.8, 1.5], spin: 0 }); pop(0, keep ? .8 : 1); crackle(.12, 5, .6);
      pt.animate([{ color: c[0] }, { color: c[1], offset: .35 }, { color: CREAM }], { duration: 460, easing: 'ease-out' });
      if (sky) { const d = document.createElement('i'); d.style.background = PSKY[sky]; ps.append(d); d.animate([{ clipPath: `circle(0px at ${f(x)}px ${f(y)}px)` }, { clipPath: `circle(${f(H * 1.2)}px at ${f(x)}px ${f(y)}px)` }], { duration: 620, easing: 'cubic-bezier(.2,.7,.3,1)' }).finished.then(() => { while (ps.firstChild && ps.firstChild !== d) ps.firstChild.remove(); }, () => {}); fx.shake(decor, 3); } }); };
  [[420, .2, .2, 250, 0, 1], [840, .82, .26, 270, 0, 2], [1260, .5, .12, 330, 0, 3], [1470, .1, .42, 180], [1680, .9, .5, 200, 0, 4], [1890, .3, .1, 200], [2100, .72, .14, 280, 0, 5], [2310, .06, .3, 180], [2520, .5, .3, 380, 0, 1], [2730, .94, .34, 180]].forEach(a => shot(...a));
  stay.forEach((s, i) => shot(3150 + i * 95, s[0], s[1], s[2], 1, i ? 0 : 4)); [[3360, .5, .2, 440], [3780, .24, .3, 260], [3960, .78, .3, 260]].forEach(a => shot(...a));
  const jump = (e, h, d) => spring(e, [{ transform: 'none' }, { transform: `translateY(${-h}px) rotate(${f(Math.random() * 5 - 2.500)}deg)`, offset: .34 }, { transform: 'none' }], { stiffness: 210, damping: 15, delay: d });
  for (let b = 0; b < 11; b++) later(260 + b * 420, () => root.open && js.forEach((e, i) => { if ((i + b) % 2 === 0 || b === 7) jump(e, 24 + Math.random() * 30, Math.random() * 70); }));
}

/* ---- styling ---- */
const snowSill = [`M0 5C6 0 14 1 22 2S40 0 52 2 74 0 84 2 98 1 100 6V10C96 14 93 9 88 10S80 15 74 11 58 9 52 12 40 14 34 10 20 10 15 13 3 15 0 10Z`, `M0 6C8 2 18 4 30 2S56-1 68 2 92 2 100 5V9C95 13 90 10 84 11S70 9 62 10 46 15 40 11 22 10 14 11 4 14 0 11Z`, `M0 3C12-1 24 3 38 3S64 4 76 3 94 0 100 4V11C95 15 92 10 86 10S66 12 58 10 44 10 36 12 24 15 19 11 5 10 0 13Z`];
const sill = p => uri(100, 16, `<path d='${p}' fill='#8f96de' transform='translate(0 1.600)'/><path d='${p}' fill='#eef0ff'/>`, "preserveAspectRatio='none'");
const speck = (() => { const R = rng(3); let a = '', b = ''; for (let i = 0; i < 90; i++) { const d = `M${f(R() * 160)} ${f(R() * 160)}h0`; i % 2 ? a += d : b += d; } return uri(160, 160, `<g stroke-linecap='round' stroke-width='1.100'><path d='${a}' stroke='#fff' opacity='.13'/><path d='${b}' stroke='#0c0630' opacity='.2'/></g>`, "width='160' height='160'"); })();
const flakes = (s, n, r) => { const R = rng(s); let d = ''; for (let i = 0; i < n; i++) d += `M${f(6 + R() * 228)} ${f(6 + R() * 228)}h0`; return uri(240, 240, `<path d='${d}' stroke='#f4f5ff' stroke-width='${r}' stroke-linecap='round'/>`, "width='240' height='240'"); };
const strip = uri(240, 34, `<path d='M0 34V20H14L24 11 34 20H50V24H66V16L78 6 90 16V24H112V19H146V24H158L168 14 178 24H196V18H226V22H240V34Z' fill='#4b52b4'/><path d='M12 21L24 10 36 21M64 17L78 5 92 17M110 18H148M156 25L168 13 180 25M194 17H228' fill='none' stroke='#eef0ff' stroke-width='3' stroke-linecap='round'/><path d='M21 24h5v5h-5zM75 19h6v6h-6zM118 24h5v5h-5zM134 24h5v5h-5zM205 22h5v6h-5z' fill='#ffd15c'/>`);
const css = `
[data-t=flugeldar]{--bg:#1b1450;--ink:${CREAM};--accent:#d6343c;--accent-ink:#fff;--btn:#ffc545;--btn-ink:${INK};--alt:#38318f;--alt-ink:${CREAM};--sheet:#fdf0d9;--sheet-ink:${INK};--sheet-dim:#6a5478;--field:#fffaf0;--field-ink:${INK};--line:#e6d1bb;--fd:'Rammetto One',system-ui;--ft:'Sofia Sans Semi Condensed',system-ui;--r:14px;--pad:14px;--gap:7px 6px;--party:#2a1f74;--party-ink:${CREAM};--cell-weight:800}
[data-t=flugeldar] #decor>*{position:absolute}
[data-t=flugeldar] #decor{--by:162px;--bb:582px;--fw:378px;--k:.62}
[data-t=flugeldar] .rf,[data-t=flugeldar] .wf,[data-t=flugeldar] .grid,[data-t=flugeldar] .gr{will-change:transform}
[data-t=flugeldar] .art{left:50%;top:calc(var(--by) - 9px);width:2px;height:2px;margin-left:-1px;overflow:visible;transform:scale(var(--k));transform-origin:50% 0}
[data-t=flugeldar] .rf{left:50%;width:var(--fw);margin-left:calc(var(--fw)*-.5);bottom:calc(100% - var(--by) - 2px);overflow:visible}
[data-t=flugeldar] .gd{left:0;right:0;bottom:0;top:calc(var(--by) - 9px);background:#241f70}
[data-t=flugeldar] .gr{left:0;right:0;top:calc(var(--bb) - 16px);bottom:-10px;overflow:hidden;background:#2b2f86}
[data-t=flugeldar] .gr svg{position:absolute;left:50%;transform:translateX(-50%);top:0;width:max(100%,600px);height:150px}
[data-t=flugeldar] .spc{inset:0;background:${speck}}
[data-t=flugeldar] .sn{left:0;right:0;top:-240px;bottom:0;animation:flugeldar-snow 26s linear infinite}
[data-t=flugeldar] .sn{background:${flakes(4, 15, 2.4)},${flakes(9, 18, 1.4)}}
@keyframes flugeldar-snow{to{transform:translate(0,240px)}}
[data-t=flugeldar] .db{width:var(--w);height:var(--w);margin:calc(var(--w)*-.5) 0 0 calc(var(--w)*-.5);overflow:visible}
[data-t=flugeldar] .db.idle{animation:flugeldar-far 13s cubic-bezier(.2,.8,.3,1) infinite}
@keyframes flugeldar-far{0%,30%{transform:scale(.1);opacity:0}32%{opacity:1}40%,56%{transform:none;opacity:1}72%,to{transform:translateY(6px);opacity:0}}
[data-t=flugeldar] .ra,[data-t=flugeldar] .tl path,[data-t=flugeldar] .stm path,[data-t=flugeldar] .smk path{fill:none;stroke-linecap:round}
[data-t=flugeldar] .ra{stroke-dasharray:130 400}
[data-t=flugeldar] .wf{inset:0}[data-t=flugeldar] .wf>*{position:absolute}
[data-t=flugeldar] .sf{inset:0;background:#e0563f;opacity:0}
[data-t=flugeldar] .up{left:50%;width:20px;height:300px;margin-left:-10px}
[data-t=flugeldar] .wl{left:50%;width:560px;height:560px;margin:-200px 0 0 -280px;overflow:visible;transform-origin:50% 35.7%}
[data-t=flugeldar] .wl .ra{stroke-dasharray:340 900}
[data-t=flugeldar] .pill{border-radius:13px;box-shadow:0 3px 0 #120b3a}
[data-t=flugeldar] #tag{border-radius:9px}
[data-t=flugeldar] .logo{z-index:3;color:${CREAM};font-size:min(12.2vw,60px,9vh);letter-spacing:-.01em;text-shadow:0 .035em 0 #ff8a3c,0 .07em 0 #e2434a,.015em .115em 0 #a3265a,.02em .16em 0 #1a0f42,-.035em 0 0 #1a0f42,.04em 0 0 #1a0f42,0 -.035em 0 #1a0f42}
[data-t=flugeldar] .logo b{display:inline-block;font-weight:400}
[data-t=flugeldar] .logo .ro{width:.42em;height:1.2em;margin:0 .02em 0 .05em;vertical-align:-.27em;overflow:visible}
[data-t=flugeldar] #app .board{align-items:flex-end}
[data-t=flugeldar][data-phase=join] .grid{opacity:1}
[data-t=flugeldar] .grid::before{content:'';position:absolute;inset:-7px -7px -9px;z-index:-1;background:linear-gradient(90deg,#f4dcb9 0 3px,#c99b8e 3px 4.500px,transparent 4.500px calc(100% - 4.500px),#7d2142 calc(100% - 4.500px) calc(100% - 3px),#dcb9a4 calc(100% - 3px)),linear-gradient(#6b1a3d 0 5px,transparent 5px),repeating-linear-gradient(90deg,#a4304a 0 3px,#93283f 3px 5px,#7f2140 5px 6px)}
[data-t=flugeldar] .c .bg{display:block}
[data-t=flugeldar] .c .bg>*,[data-t=flugeldar] .mk>*,[data-t=flugeldar] .mk .lit>*,[data-t=flugeldar] .mk .pit>*{position:absolute}
[data-t=flugeldar] .g{inset:0;border:3px solid;border-color:#fff1d6 #e6c9a8 #d5ab90 #f8e2c0;border-radius:3px 3px 1px 1px;background:linear-gradient(116deg,#1b1e5c 0 30%,#252a70 30% 47%,#1b1e5c 47% 53%,#252a70 53% 58%,#1b1e5c 58%);box-shadow:0 0 0 1.500px #5f1838}
[data-t=flugeldar] .cu{left:3px;right:3px;top:23%;bottom:3px;width:calc(100% - 6px);height:calc(77% - 3px)}
[data-t=flugeldar] .it{bottom:7%;width:31%;height:31%}
[data-t=flugeldar] .it.s,[data-t=flugeldar] .c.x .hint{visibility:hidden}
[data-t=flugeldar] .c.has .it{width:25%;height:25%;opacity:.8}
[data-t=flugeldar] .tb{left:3px;right:3px;top:20.500%;height:2.500px;background:#eed3b0;border-bottom:1px solid #7f4a68}
[data-t=flugeldar] .fl{inset:3px;opacity:0}
[data-t=flugeldar] .c::after{content:'';position:absolute;left:-4%;right:-4%;bottom:-4px;height:12%;background:${sill(snowSill[0])} 0 0/100% 100%;z-index:4;pointer-events:none}
[data-t=flugeldar] .c[data-s="1"]::after{background-image:${sill(snowSill[1])}}
[data-t=flugeldar] .c[data-s="2"]::after{background-image:${sill(snowSill[2])}}
[data-t=flugeldar] .c .txt{inset:22% 4% 9%;z-index:3;line-height:1.04;text-shadow:${DARK}}
[data-t=flugeldar] .c .hint{top:3px;height:18%;left:0;right:0;z-index:3;opacity:1;color:#c8cdff;display:flex;align-items:center;justify-content:center;letter-spacing:.01em}
[data-t=flugeldar] .c.e .hint{top:22%;bottom:9%;height:auto;opacity:1}
[data-t=flugeldar] .c.x .txt,[data-t=flugeldar] .c.x .hint{color:${INK}}
[data-t=flugeldar] .c.x .txt{translate:0 -6%;text-shadow:${LIT}}
[data-t=flugeldar] .c.sel .bg{outline:4px solid #ffc545;outline-offset:1px;border-radius:3px}
[data-t=flugeldar] .lit{inset:3px;overflow:hidden;background:radial-gradient(ellipse at 50% 44%,#ffe48f 0 38%,#ffd566 38% 66%,#ffc64c 66%)}
[data-t=flugeldar] .lc{left:0;top:21%;width:100%;height:79%}
[data-t=flugeldar] .bst{width:58%;aspect-ratio:1;margin:-37% 0 0 -29%;opacity:.6;overflow:visible}
[data-t=flugeldar] .bst .ra{stroke-width:4.200}
[data-t=flugeldar] .pit{inset:22% 3px 3px;overflow:hidden}
[data-t=flugeldar] .sil{bottom:5%;width:46%;opacity:.7}
[data-t=flugeldar] .big{width:250%;aspect-ratio:1;margin:-125% 0 0 -125%;opacity:0;overflow:visible}
[data-t=flugeldar] .rk{width:13px;height:37px;margin-left:-6.500px;bottom:4%;opacity:0}
[data-t=flugeldar] .tr{width:3px;margin-left:-1.500px;bottom:5%;height:70%;opacity:0;transform-origin:50% 100%;background:repeating-linear-gradient(#ffe08a 0 4px,transparent 4px 7px)}
[data-t=flugeldar] .smk{left:28%;width:44%;height:90%;bottom:6%;opacity:0}
[data-t=flugeldar] .sa{top:21%;bottom:2px;width:49%;border:2.500px solid #fff1d6;background:rgba(170,214,255,.5);opacity:0;-webkit-backface-visibility:visible}
[data-t=flugeldar] .sa.l{left:1px;transform-origin:0 50%;transform:${OPEN(-1)}}
[data-t=flugeldar] .sa.r{right:1px;transform-origin:100% 50%;transform:${OPEN(1)}}
[data-t=flugeldar] .stm{left:4%;width:92%;top:93%;opacity:0;transform-origin:50% 0;overflow:visible}
[data-t=flugeldar] .stm path{stroke-width:3}
[data-t=flugeldar] .c.w .sa,[data-t=flugeldar] .c.w .stm{opacity:1}
[data-t=flugeldar] .c.w .g{border-color:#ffc545;box-shadow:0 0 0 2px #fff1d6}
[data-t=flugeldar] .c.w .lit{background:radial-gradient(ellipse at 50% 44%,#fff6cf 0 40%,#ffe88f 40% 70%,#ffd55a 70%)}
[data-t=flugeldar] .btn{box-shadow:0 4px 0 #b9502c;font-size:17px}
[data-t=flugeldar] #acts .btn{font-size:16px}
[data-t=flugeldar] #acts .btn.hot{font-size:17px;box-shadow:0 4px 0 #7c1539}
[data-t=flugeldar] #acts .btn.alt{background:#4a43a8;box-shadow:0 4px 0 #1d1658}
[data-t=flugeldar] #msg{font-size:16.500px}
[data-t=flugeldar] #msg .num{font-size:22px;margin-bottom:2px}
[data-t=flugeldar] .panel{border:4px solid #fff;outline:3px solid #6b1a3d;border-radius:8px;box-shadow:0 0 0 8px rgba(27,14,60,.55)}
[data-t=flugeldar] .panel::before{content:'';position:absolute;left:-12px;right:-12px;top:-15px;height:22px;background:${sill(snowSill[1])} 0 0/100% 100%}
[data-t=flugeldar] .panel label,[data-t=flugeldar] .sheet h2{font-size:23px}
[data-t=flugeldar] .panel .btn,[data-t=flugeldar] .sheet .btn{box-shadow:0 4px 0 #7c1539}
[data-t=flugeldar] .sheet .btn.alt{box-shadow:0 4px 0 #c9ab98}
[data-t=flugeldar] .sheet .in{background-image:${speck}}
[data-t=flugeldar] .grab{height:46px;margin-bottom:0;background:${strip} 50% 100%/auto 28px repeat-x,#251c6b}
[data-t=flugeldar] .grab::after{background:#fff;opacity:.75;top:8px}
[data-t=flugeldar] .sheet.top .in{border-bottom:5px solid #d6343c}
[data-t=flugeldar] #rows .n{color:#c22a36;font-size:19px}
[data-t=flugeldar] #cg{padding:8px 0 4px}
[data-t=flugeldar] #toast{background:#251c6b;color:${CREAM};border-radius:12px;box-shadow:0 0 0 3px ${CREAM}}
[data-t=flugeldar] #pdecor>*{position:absolute}
[data-t=flugeldar] .ps,[data-t=flugeldar] .ps i,[data-t=flugeldar] .pf{inset:0;position:absolute}
[data-t=flugeldar] .bnd{inset:0;width:100%;height:100%}
[data-t=flugeldar] .pw{left:50%;bottom:86px;width:2px;height:2px;overflow:visible}
[data-t=flugeldar] .pb{position:absolute;aspect-ratio:1;translate:-50% -50%;overflow:visible}
[data-t=flugeldar] .tl{position:absolute;inset:0;width:100%;height:100%}
[data-t=flugeldar] .tl path{stroke-width:4}
[data-t=flugeldar] .j{transform-box:fill-box;transform-origin:50% 100%}
[data-t=flugeldar] .cr{left:50%;bottom:0;width:max(100%,430px);max-width:640px;transform:translateX(-50%);overflow:visible}
[data-t=flugeldar] #party .in{padding-bottom:calc(120px + env(safe-area-inset-bottom));gap:12px}
[data-t=flugeldar] #pt{font-size:min(18.500vw,100px);text-shadow:0 .03em 0 #ff8a3c,0 .06em 0 #e2434a,.015em .1em 0 #a3265a,.05em 0 0 #1a0f42,-.05em 0 0 #1a0f42,0 -.05em 0 #1a0f42,.04em .15em 0 #1a0f42,-.035em .13em 0 #1a0f42}
[data-t=flugeldar] #pw{font-size:min(8vw,38px);text-shadow:0 2px 0 #1a0f42,2px 0 0 #1a0f42,-2px 0 0 #1a0f42,0 -2px 0 #1a0f42,2px 4px 0 #1a0f42,-1.500px 3px 0 #1a0f42}
[data-t=flugeldar] #pl li{background:#ffd566;color:${INK};border:3px solid ${CREAM};border-radius:3px;padding:2px 14px;box-shadow:0 0 0 2px #6b1a3d}
[data-t=flugeldar] #party .btn{box-shadow:0 5px 0 #b9502c;font-size:20px}
@media (max-height:560px){[data-t=flugeldar] .logo{font-size:min(7.700vw,30px);margin:-36px 0 10px;padding-left:38px}}
@media (prefers-reduced-motion:reduce){[data-t=flugeldar] .sn,[data-t=flugeldar] .db.idle{animation:none}}`;

const deco = (x, y, w, t, c, k = '') => svg('db ' + k, '-100 -100 200 200', burst(t, 96, c), `style="left:${x}%;top:${y};--w:${w}px"`);
const ground = `<svg viewBox="0 0 600 150" preserveAspectRatio="none"><path d="M0 20Q70 6 150 13T320 9 470 13 600 8V150H0Z" fill="#5a62c4"/><path d="M0 27Q90 13 180 20T350 16 600 18V150H0Z" fill="#363c9b"/><path d="M0 74Q120 52 260 66T600 56V150H0Z" fill="#2f348e"/><path d="M130 30q50 9 110 1M330 27q40 8 90 0M190 48h0M206 54h0M222 49h0M238 55h0M254 50h0M270 56h0M286 51h0" fill="none" stroke="#5159bb" stroke-width="4" stroke-linecap="round"/></svg>`;

S.theme({
  id: 'flugeldar', name: 'Flugeldar', bar: '#1b1450', fonts: 'family=Rammetto+One&family=Sofia+Sans+Semi+Condensed:wght@600;700;800', fit: { w: .85, h: .62 }, ratio: 1.12, css,
  logo: [...'SKAUP'].map((c, i) => `<b style="transform:rotate(${[-4, 2, -2, 3, -2][i]}deg) translateY(${[2, -2, 1, -1, 2][i]}%)">${c}</b>`).join('') + svg('ro', '0 0 34 96', `<path d="M17 60V94" stroke="#1a0f42" stroke-width="7" stroke-linecap="round"/><path d="M17 60V93" stroke="#ffd9a0" stroke-width="3.500" stroke-linecap="round"/><path d="M4 24H32V72H4Z" fill="#1a0f42"/><path d="M3 22H31V69H3Z" fill="#d6343c"/><path d="M3 32H31V41H3ZM3 50H31V59H3Z" fill="${CREAM}"/><path d="M22 22H31V69H22Z" fill="#8c1f5e" opacity=".3"/><path d="M-2 25L17 0 36 25Z" fill="#ffc545"/><path d="M17 0L36 25H22Z" fill="#ff8a3c"/><path d="${S.star(27, 82, 12, 4, 8, 10)}" fill="#ffe08a"/><path d="M40 92h0M44 80h0M36 74h0M34 97h0" stroke="#ffc545" stroke-width="3.500" stroke-linecap="round"/>`) + [...'NGO'].map((c, i) => `<b style="transform:rotate(${[2, -3, 4][i]}deg) translateY(${[-1, 2, -2][i]}%)">${c}</b>`).join(''),
  decor: svg('art', '0 0 2 2', skyArt) + deco(12, 'calc(var(--by)*.52)', 118, 2, ['#e8637f', '#f7a98f', '#ffe08a']) + deco(90, 'calc(var(--by)*.36)', 132, 0, ['#e8a13c', '#f0705a', '#ffe9b0']) + deco(47, 'calc(var(--by)*.16)', 92, 1, ['#57c2b4', '#4a86cc', '#d6f5cf']) + deco(68, 'calc(var(--by)*.66)', 74, 5, ['#ff9ac4', '#c4a1ff', '#fff'], 'idle') + '<div class="wf"></div><div class="gd"></div>' + svg('art', '0 0 2 2', city) + '<div class="sn"></div><div class="spc"></div><div class="gr">' + ground + '</div>' + svg('rf', '0 0 400 70', roof),
  partyDecor: `<div class="ps"></div><svg class="bnd" viewBox="0 0 400 800" preserveAspectRatio="none"><path d="M0 0H400V120Q340 96 270 118T130 112 0 134Z" fill="#12083a" opacity=".3"/><path d="M0 0H400V60Q330 36 260 58T120 50 0 72Z" fill="#12083a" opacity=".3"/><path d="M0 520Q80 496 160 514T310 506 400 520V800H0Z" fill="#ff8a6a" opacity=".13"/><path d="M0 400Q90 376 170 396T320 386 400 402V800H0Z" fill="#ff8a6a" opacity=".1"/></svg><div class="pf"></div>` + svg('pw', '0 0 2 2', `<g transform="scale(1.160)">${city.replace('opacity=".55"', 'opacity=".5"')}</g>`) + '<div class="spc" style="inset:0"></div>' + svg('cr', '0 0 430 150', '<path d="M-200 110Q100 92 215 100T630 104V160H-200Z" fill="#4a52b4"/>' + crowd),
  thumb: (() => { let w = ''; const lit = [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0]; for (let i = 0; i < 12; i++) { const x = 13 + i % 4 * 25.3, y = 87 + (i / 4 | 0) * 24.500; w += `<path d="M${f(x)} ${f(y)}h22v20h-22z" fill="${CREAM}"/><path d="M${f(x + 2)} ${f(y + 2)}h18v16h-18z" fill="${lit[i] ? '#ffd566' : '#232868'}"/>${lit[i] ? `<g transform="translate(${f(x + 11)} ${f(y + 9)})">${burst(i, 9, C[i % 7])}</g>` : ''}<path d="M${f(x - 1)} ${f(y + 19)}q6-3 12-1t12 0v3q-6 2-12 0t-12 1z" fill="#eef0ff"/>`; }
    const st = s => s.replace(/class="ra"/g, 'fill="none" stroke-linecap="round"'); return `<svg viewBox="0 0 124 158"><path d="M0 0H124V158H0Z" fill="#1b1450"/><g transform="translate(58 82) scale(.52)">${skyArt}</g>${st(`<g transform="translate(38 31)">${burst(0, 27, SKYC[0])}</g><g transform="translate(97 22)">${burst(2, 19, SKYC[3])}</g><g transform="translate(74 50)">${burst(1, 11, SKYC[2])}</g>`)}<g transform="translate(58 82) scale(.52)">${city}</g><path d="M6 82H118V158H6Z" fill="#a4304a"/><path d="M12 82V158M20 82V158M28 82V158M36 82V158M44 82V158M52 82V158M60 82V158M68 82V158M76 82V158M84 82V158M92 82V158M100 82V158M108 82V158" stroke="#8a2440" stroke-width="2"/><path d="M3 82Q5 75 14 76T44 75 78 76 108 75 121 82Q116 87 110 83T92 85 74 83 52 86 34 83 16 86 3 82Z" fill="#eef0ff"/>${st(w)}</svg>`; })(),
  cell(b, { i, r }) { b.dataset.s = r(3) * 3 | 0; const k = i * 7 + (r(4) * 5 | 0), cu = [1, 0, 2, 4, 1, 3, 0][k % 7], t = [['#3a2f86', '#2d2674'], ['#4c2b74', '#3c2264'], ['#234f7c', '#1c406c']][(r(5) * 3) | 0], it = (i * 5 + (r(6) * 3 | 0)) % 9, right = r(7) < .5;
    b.firstChild.innerHTML = `<i class="g"></i>${svg('cu', '0 0 100 100', curt(cu, ...t), ST)}${it < 6 ? svg('it', '0 0 40 40', IT[it], `style="${right ? 'right' : 'left'}:6%"`) : it === 6 ? svg('it s', '0 0 40 40', STAR, `style="${right ? 'right' : 'left'}:4%"`) : ''}<i class="tb"></i><i class="fl"></i>`; },
  mark,
  stamp(b, { i, r, mk, fx, spring, sfx, calm, grid }) {
    const q = s => mk.querySelector(s), t = b.querySelector('.txt'), hn = b.querySelector('.hint'), c = pickC(i, r), [x, y] = where(r); whistle(); pop(T0 / 1000); crackle(T0 / 1000 + .07);
    const had = !!grid.querySelector('.c.w'); hold.forEach(a => a.cancel()); hold = []; if (calm) return;
    const D = { duration: T0, easing: 'cubic-bezier(.35,.1,.7,1)' }, a = fx.at(b), H = a.h, up = H * (.96 - y / 100) - 22;
    q('.rk').animate([{ transform: 'translateY(26px) scale(1,.7)', opacity: 1 }, { transform: 'translateY(0) scale(1,.85)', opacity: 1, offset: .25 }, { transform: `translateY(${-up}px) scale(.9,1.15)`, opacity: 1 }], D);
    q('.tr').animate([{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1, offset: .5 }, { transform: 'scaleY(1) translateY(6px)', opacity: 0 }], { duration: T0 * 2, easing: 'cubic-bezier(.35,.1,.7,1)' });
    q('.lit').animate([{ opacity: 0 }, { opacity: 1, offset: .06 }, { opacity: .3, offset: .3 }, { opacity: 1, offset: .42 }, { opacity: 1 }], { duration: 230, delay: T0, fill: 'backwards' });
    q('.mk>.tb, .tb').animate([{ opacity: 0 }, { opacity: 0 }], T0);
    for (const e of [t, hn]) { b._k?.cancel(); const k = { color: e === t ? CREAM : '#c8cdff', textShadow: e === t ? DARK : 'none' }; hold.push(e.animate([k, k], T0)); } spring(t, [{ transform: 'scale(.84)' }, { transform: 'none' }], { stiffness: 460, damping: 13, delay: T0 });
    bloom(q('.big'), { delay: T0, out: 250, k: 420, c: 19 }); const bs = q('.bst'); spring(bs, [{ transform: 'scale(0)' }, { transform: 'none' }], { stiffness: 330, damping: 13, delay: T0 + 210 });
    spring(q('.sil'), [{ transform: 'translateY(115%) rotate(-10deg)' }, { transform: 'none' }], { stiffness: 340, damping: 13, delay: T0 + 170 });
    const X = a.x + a.w * (x - 50) / 100, Y = a.y + a.h * (y - 50) / 100, d = T0 / 1000;
    fx.burst({ x: X, y: Y, n: 14, even: true, colors: [c[0], c[1], '#ffe08a'], shapes: ['line'], size: [1.6, 2.6], speed: [150, 330], gravity: 260, drag: 3, life: [.4, .75], spin: 0, delay: d }); fx.burst({ x: X, y: Y, n: 8, colors: [CREAM, c[0]], shapes: ['star4', 'dot'], size: [2, 4], speed: [50, 170], gravity: 330, life: [.5, .9], delay: d });
    fx.burst({ x: X, y: a.y + a.h * .42, n: 6, colors: ['#ffe08a', '#ff8a3c'], shapes: ['dot'], size: [1, 2.2], speed: [30, 110], angle: PI / 2, arc: 1.4, life: [.2, .35] }); fx.burst({ x: a.x, y: a.y + a.h * .5, n: 7, colors: ['#eef0ff'], shapes: ['dot'], size: [1.2, 2.4], speed: [30, 120], angle: PI / 2, arc: 2.4, gravity: 500, life: [.3, .5], delay: d });
    const R = i / 5 | 0, K = i % 5; [...grid.children].forEach((n, j) => { const v = Math.abs((j / 5 | 0) - R) + Math.abs(j % 5 - K); if (v !== 1) return; const e = n.querySelector('.fl'); if (!e || n.classList.contains('x')) return; e.style.background = c[0]; e.animate([{ opacity: 0 }, { opacity: 0.5, offset: .1 }, { opacity: 0 }], { duration: 460, delay: T0 + 18, easing: 'cubic-bezier(.2,.6,.4,1)' }); });
    later(T0, () => fx.shake(grid, 2.5));
    queueMicrotask(() => { const w = [...grid.querySelectorAll('.c.w')].filter(n => !n._w); w.forEach(n => { n._w = 1; n.querySelectorAll('.sa,.stm').forEach(e => hold.push(e.animate([{ opacity: 0 }, { opacity: 0 }], 900))); }); if (had && w.length) later(430, () => { hold.forEach(a => a.cancel()); openWindows(w); }); });
  },
  unmark(b, { mk, sfx, calm, grid }) {
    queueMicrotask(() => [...grid.children].forEach(n => { if (!n.classList.contains('w')) n._w = 0; })); sfx.noise({ t: .025, vol: .22, f: 2400 }); sfx.tone({ f: 330, to: 120, t: .1, vol: .07, type: 'triangle' }); sfx.noise({ t: .2, vol: .035, f: 1400, to: 300, at: .1 }); if (calm) return;
    const q = s => mk.querySelector(s), A = (s, k, d, dl = 0, e = 'cubic-bezier(.5,0,.8,.5)') => q(s).animate(k, { duration: d, delay: dl, easing: e, fill: 'both' });
    for (const e of [b.querySelector('.txt'), b.querySelector('.hint')]) { const k = { color: INK, textShadow: e.className === 'txt' ? LIT : 'none' }; b._k = e.animate([k, k], 140); }
    A('.sil', [{ transform: 'none' }, { transform: 'translateY(-8%)', offset: .3 }, { transform: 'translateY(115%)' }], 150); A('.bst', [{ transform: 'none', opacity: .6 }, { transform: 'scale(1.12)', opacity: .6, offset: .3 }, { transform: 'scale(.3)', opacity: 0 }], 160);
    A('.lit', [{ opacity: 1 }, { opacity: 1, offset: .22 }, { opacity: .15, offset: .3 }, { opacity: .9, offset: .46 }, { opacity: .9, offset: .56 }, { opacity: 0, offset: .66 }, { opacity: 0 }], 230, 0, 'linear');
    q('.smk').firstChild.style.strokeDasharray = '90 200'; q('.smk').firstChild.animate([{ strokeDashoffset: 90 }, { strokeDashoffset: -20 }], { duration: 340, delay: 60, easing: 'cubic-bezier(.2,.6,.5,1)', fill: 'both' });
    return A('.smk', [{ opacity: 0, transform: 'translateY(20%) scaleX(.6)' }, { opacity: .75, offset: .35 }, { opacity: 0, transform: 'translateY(-16%) scaleX(1.25)' }], 330, 50, 'cubic-bezier(.3,.4,.6,1)').finished;
  },
  line(cells, { calm }) { hold.forEach(a => a.cancel()); hold = []; cells.forEach(n => { n._w = 1; }); if (calm) return; openWindows(cells); [392, 494, 587, 784].forEach((q, k) => S.sfx.tone({ f: q, t: .32, vol: .055, type: 'triangle', at: k * .095 + .04 })); later(260, () => willow(dec)); },
  enter({ app, decor }) { dec = decor;
    const g = app.querySelector('#grid'), bd = app.querySelector('#board'), lg = app.querySelector('#logo'), set = () => { const a = g.offsetWidth, r = bd.offsetTop + bd.offsetHeight, by = r - g.offsetHeight - 7, st = decor.style, lb = innerHeight <= 560 ? 40 : lg.offsetTop + lg.offsetHeight; st.setProperty('--by', by + 'px'); st.setProperty('--bb', r + 9 + 'px'); st.setProperty('--fw', a + 24 + 'px'); st.setProperty('--k', Math.max(.62, Math.min(1.25, (by - lb) / 122)).toFixed(3)); };
    set(); ro?.disconnect(); ro = new ResizeObserver(set); ro.observe(bd); ro.observe(g); g.querySelectorAll('.c.w').forEach(n => { n._w = 1; });
  },
  leave() { ro?.disconnect(); ro = null; stopShow(); hold.forEach(a => a.cancel()); hold = []; if (dec) for (const p of ['--by', '--bb', '--fw', '--k']) dec.style.removeProperty(p); dec = null; },
  party
});
})();
