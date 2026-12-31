/* Límmiðar: a New Year's Eve sticker book. Every mark is a die-cut sticker that is slapped on and can be peeled off again. */
(() => {
const S = window.SKP, INK = '#5b0f1e', RED = '#e63f2e', PINK = '#f78fbd', HOT = '#ee4d93', ORA = '#f6a01f', BUT = '#ffd66b', CRE = '#fff6e4', SKY = '#86cdea', GRN = '#2f9463', MINT = '#a4dcc3', BLU = '#2c3f86';
const n1 = v => +v.toFixed(1);

/* ---------- drawing helpers ---------- */
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const C = (x, y, r, f, z = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${z}/>`;
const G = (t, k) => `<g transform="${t}">${k}</g>`;
const NS = 'stroke="none"';
const L = (d, w = 3, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
/* hand-cut star: uneven arms, slightly bent, always the same for the same seed */
function cut(x, y, R, q, n, seed) { let s = seed * 9301 + 49297, d = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280, a0 = r() * 360; for (let i = 0; i < n * 2; i++) { const k = i % 2 ? R * q * (.86 + r() * .3) : R * (.8 + r() * .32), a = (a0 + i * 180 / n + (r() - .5) * 16) * Math.PI / 180; d += (i ? 'L' : 'M') + n1(x + k * Math.cos(a)) + ' ' + n1(y + k * Math.sin(a)); } return d + 'Z'; }
const face = (x, y, k = 1, c = HOT) => G(`translate(${x} ${y}) scale(${k})`, C(-9, 0, 2.5, INK, NS) + C(9, 0, 2.5, INK, NS) + L('M-5 4Q0 10 5 4', 2.6) + C(-15, 5, 3.4, c, NS + ' opacity=".55"') + C(15, 5, 3.4, c, NS + ' opacity=".55"'));
const spark = (x, y, r, f = '#fff') => P(S.star(x, y, r, r * .28, 4), f, NS);

/* ---------- the stickers: [outline shapes, art, colour behind it, extra outline width] ---------- */
const K = [];
{ // party hat
  const p = t => [n1(50 - 32 * t), n1(16 + 60 * t), n1(50 + 32 * t), n1(16 + 77 * t)], band = (a, b, f) => { const [l, y, r, c] = p(a), [l2, y2, r2, c2] = p(b); return P(`M${l} ${y}Q50 ${c} ${r} ${y}L${r2} ${y2}Q50 ${c2} ${l2} ${y2}Z`, f); };
  const cone = 'M50 16L82 76Q50 93 18 76Z', pom = S.star(50, 15, 12, 7.5, 9);
  K.push([G('rotate(-10 50 50)', P(cone, 0) + P(pom, 0)), G('rotate(-10 50 50)', P(cone, HOT) + band(.3, .46, BUT) + band(.62, .78, SKY) + C(45, 53, 3.4, CRE, NS) + C(57, 52, 3.4, CRE, NS) + C(38, 73, 3.6, CRE, NS) + C(50, 77, 3.6, CRE, NS) + C(63, 73, 3.6, CRE, NS) + P(pom, ORA)), MINT]);
}
{ // champagne glass
  const bowl = 'M15 25H85C85 49 69 59 50 59S15 49 15 25Z', foot = 'M46 58H54V78Q66 80 70 88H30Q34 80 46 78Z';
  K.push([G('rotate(7 50 50)', P(bowl, 0) + P(foot, 0) + C(35, 13, 5, 0) + C(52, 8, 4, 0) + C(66, 14, 4.500, 0)), G('rotate(7 50 50)', P(foot, CRE) + P(bowl, CRE) + P('M18 34Q34 28 50 34T82 34C79 48 66 56 50 56S21 48 18 34Z', BUT, NS) + L(bowl) + C(35, 13, 5, CRE) + C(52, 8, 4, BUT) + C(66, 14, 4.500, CRE) + face(50, 41, 1) + L('M76 31Q75 39 71 44', 3, '#fff')), PINK]);
}
{ // popping bottle
  const b = 'M35 58Q35 46 42 40V26H58V40Q65 46 65 58V96H35Z', foam = 'M40 27C30 28 29 17 37 16C36 7 48 5 51 11C56 5 67 9 64 17C71 20 68 29 60 27Z', cork = 'M40 -3L43 -13H57L60 -3Z', t = 'translate(-3 7) rotate(20 50 55)';
  K.push([G(t, P(b, 0) + P(foam, 0) + P(cork, 0)), G(t, P(b, GRN) + P('M42 28H58V41H42Z', ORA) + P('M35 60H65V82H35Z', CRE) + P(cut(50, 71, 9, .45, 5, 4), RED, NS) + L('M41 50Q40 53 40 56', 3, '#9fdcb8') + P(foam, '#fff') + P(cork, '#dba566') + L('M29 4L22 -2M71 4L78 -2')), SKY]);
}
{ // disco star
  const s = S.star(50, 47, 43, 24, 5), cols = [HOT, PINK, '#ffc2dc', '#fff', RED]; let t = ''; for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) t += P(`M${x * 9 + 6} ${y * 9 + 3}h8v8h-8z`, cols[(x * 7 + y * 3 + x * y) % 5], NS);
  K.push([P(s, 0), `<clipPath id="stj-ds"><path d="${s}"/></clipPath>` + P(s, '#c92f72', 'stroke-width="7"') + `<g clip-path="url(#stj-ds)">${t}</g>` + L(s, 3.4) + spark(37, 36, 13) + spark(66, 56, 8), MINT]);
}
{ // rocket
  const t = 'translate(-2 -2) rotate(36 50 50)', nose = 'M32 32L50 6L68 32Z', body = 'M36 32H64V66H36Z', fl = 'M41 67L38 84L46 78L50 94L55 78L62 84L59 67Z';
  K.push([G(t, P(nose, 0) + P(body, 0) + P(fl, 0)) + P(cut(24, 22, 11, .4, 5, 3), 0), G(t, P(fl, ORA) + P(body, RED) + P('M36 38L64 46V55L36 47Z', CRE, NS) + P('M36 56L64 64V66H45L36 63Z', CRE, NS) + L(body) + P(nose, BLU) + L('M49 14L42 25', 3, '#8fa4ea')) + P(cut(24, 22, 11, .4, 5, 3), BUT), SKY]);
}
{ // sparkler
  const a = cut(48, 40, 42, .42, 11, 6), st = 'M48 42L64 97';
  K.push([P(a, 0) + `<path d="${st}" fill="none" stroke-width="18"/>`, L(st, 7) + L(st, 2.6, '#d9a9b4') + P(a, ORA) + P(cut(48, 40, 27, .42, 10, 8), BUT, NS) + P(cut(48, 40, 15, .4, 9, 2), '#fff', NS) + C(20, 20, 2.200, CRE, NS), PINK]);
}
{ // lucky clover
  const h = 'M50 46C36 41 25 27 34 15C40 8 49 11 50 19C51 11 60 8 66 15C75 27 64 41 50 46Z', r = [45, 135, 225, 315], st = 'M50 48Q53 72 68 88', all = f => r.map(a => G(`rotate(${a} 50 46)`, f(a))).join('');
  K.push([`<path d="${st}" fill="none" stroke-width="20"/>` + all(() => P(h, 0)), L(st, 8.5) + L(st, 3.6, GRN) + all(a => P(h, a % 90 ? '#43b078' : GRN) + L('M50 40V25', 2.400, '#a6e3c0')) + C(50, 46, 15.500, '#43b078', NS) + face(50, 44, .9, BUT), '#ffb9d2']);
}
{ // clock at midnight
  let tk = ''; for (let i = 0; i < 12; i++) tk += `<path d="M50 ${i % 3 ? 31 : 32.500}V28" transform="rotate(${i * 30} 50 50)"/>`;
  const bell = 'M14 30A14 14 0 0 1 36 12Z';
  const two = f => f + G('translate(100 0) scale(-1 1)', f);
  K.push([two(P(bell, 0) + `<path d="M31 76L24 87" fill="none" stroke-width="18"/>`) + C(50, 50, 34, 0) + C(50, 11, 5, 0), two(P(bell, ORA) + L('M31 76L24 87', 6)) + L('M50 11V17', 4) + C(50, 11, 4.500, ORA) + C(50, 50, 34, RED) + C(50, 50, 25.500, CRE) + `<g fill="none" stroke-width="2.600">${tk}</g>` + L('M50 50V37', 5) + L('M50 50L46.500 32', 3.400) + C(50, 50, 3.600, RED) + L('M24 41Q28 31 35 27', 3, '#ffb3a3'), SKY]);
}
{ // party horn
  const cone = 'M8 79L42 27L74 60L16 87Z', bell = '<ellipse cx="58" cy="43.500" rx="24" ry="10.500" transform="rotate(46 58 43.500)" fill="F"/>', ws = ['M60 38C60 26 70 26 68 17S54 12 57 4', 'M66 45C76 42 75 54 85 52S88 40 97 43'], s1 = cut(84, 20, 11, .45, 5, 3), t = 'translate(-3 1)';
  K.push([G(t, P(cone, 0) + bell.replace('F', '0') + ws.map(d => `<path d="${d}" fill="none" stroke-width="18"/>`).join('') + P(s1, 0)), G(t, P(cone, SKY) + P('M18 63.500L28 49L46 73L30 80Z', CRE, NS) + P('M37 35L42 27L74 60L62 65.500Z', CRE, NS) + L(cone) + bell.replace('F', '#a3182b') + ws.map((d, i) => L(d, 8) + L(d, 3.400, i ? BUT : HOT)).join('') + P(s1, ORA)), '#ffb9d2']);
}
{ // sleepy moon with a party hat
  const m = 'M66 13A39 39 0 1 0 86 62A31 31 0 0 1 66 13Z', hat = 'M20 26L22 -1L46 12Z', s = cut(76, 36, 13, .45, 5, 7), t = 'translate(1 6)';
  K.push([G(t, P(m, 0) + P(hat, 0) + C(22, -1, 5, 0) + P(s, 0)), G(t, P(m, BUT) + G('translate(29 48) rotate(-8)', L('M-13 0Q-9 5 -5 0M5 0Q9 5 13 0', 2.800) + L('M-5 10Q1 17 8 10', 2.800) + C(-14, 9, 4, ORA, NS) + C(15, 9, 4, ORA, NS)) + P(hat, RED) + L('M21 13L36 19', 4, CRE) + L(hat) + C(22, -1, 5, SKY) + P(s, HOT)), '#a9d9f0']);
}
{ // 2027 foil balloons
  const d = ['M15 21Q17 10 27 10Q39 11 37 22Q36 30 15 41H40', 'M71 10Q58 10 58 25.500T71 41T84 25.500T71 10Z', 'M15 66Q17 55 27 55Q39 56 37 67Q36 75 15 86H40', 'M58 56H84Q74 68 70 86'], q = d.join(''), t = 'translate(1 -1) rotate(-5 50 50)';
  K.push([G(t, `<path d="${q}" fill="none" stroke-width="28"/>`), G(t, `<path d="${q}" fill="none" stroke-width="16.500"/>` + L(d[0] + d[3], 11.500, RED) + L(d[1] + d[2], 11.500, HOT) + L('M17 17Q20 9 28 8.500M57 20Q60 9 68 8.500M17 62Q20 54 28 53.500M59 54H74', 2.800, '#ffd9e2') + L('M18 42H26M66 82L68 76M18 87H26M80 34Q82 30 82 26', 2.400, '#ffb9a6')), SKY]);
}
{ // disco ball
  const c = ['#fff', '#cfe9f5', SKY, PINK, '#ffd9e8', BUT], b = c.map(() => ''), R = 34, X = (u, v) => n1(50 + R * Math.cos(v) * Math.sin(u)), Y = v => n1(48 + R * Math.sin(v)); for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) { const h = Math.PI, u = -h / 2 + i * h / 8 + .035, w = u + h / 8 - .07, v = -h / 2 + j * h / 7 + .04, z = v + h / 7 - .08; b[(i * 5 + j * 3 + i * j) % 6] += `M${X(u, v)} ${Y(v)}L${X(w, v)} ${Y(v)}L${X(w, z)} ${Y(z)}L${X(u, z)} ${Y(z)}Z`; }
  K.push([C(50, 48, 35, 0) + P('M44 5H56V16H44Z', 0) + P(S.star(80, 18, 13, 4, 4), 0), P('M45 6H55V16H45Z', ORA) + C(50, 48, 35, BLU) + b.map((d, i) => P(d, c[i], NS)).join('') + P(S.star(80, 18, 13, 4, 4), BUT) + spark(36, 34, 10), PINK]);
}
{ // star glasses
  const a = 'M29 17L37 33L55 35L43 47L46 65L29 57L12 65L15 47L3 35L21 33Z', q = 'M29 28L33.500 38L44 39L37 46L39 56L29 51L19 56L21 46L14 39L24.500 38Z', two = f => f + G('translate(100 0) scale(-1 1)', f), t = 'translate(0 4) rotate(-6 50 45)';
  K.push([G(t, two(P(a, 0)) + P('M42 36H58V46H42Z', 0)), G(t, L('M42 41Q50 34 58 41', 8) + L('M42 41Q50 34 58 41', 3.400, RED) + two(P(a, RED) + P(q, BLU)) + L('M23 41L28 35M66 41L71 35', 3, '#a9d9f0')), PINK]);
}

/* ---------- sticker layers ---------- */
let uid = 0;
const box = (c, k) => `<svg class="${c}" viewBox="0 0 100 100">${k}</svg>`;
const shape = (k, c) => `<g fill="${c}" stroke="${c}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">${K[k][0].replace(/fill="0"/g, '')}</g>`;
const front = k => box('f', `<g opacity=".26" transform="translate(1.200 3)">${shape(k, INK)}</g>${shape(k, '#fff')}<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${K[k][1]}</g>`);
const under = k => { const m = 'stj-m' + ++uid; return box('us', shape(k, INK)) + box('u', `<defs><mask id="${m}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140">${shape(k, '#fff')}</mask><linearGradient id="${m}g"><stop stop-color="#8d6a63"/><stop offset=".18" stop-color="#cdb3a6"/><stop offset=".42" stop-color="#fffaf0"/><stop offset=".7" stop-color="#e9d6c6"/><stop offset="1" stop-color="#d6bfb1"/></linearGradient></defs><g mask="url(#${m})"><rect x="-20" y="-20" width="140" height="140" fill="#d6bfb1"/><rect class="bd" y="-90" width="46" height="180" fill="url(#${m}g)"/></g>`); };
const sheen = (k, gold) => { const m = 'stj-m' + ++uid, c = gold ? ['#ffb400', '#fff3b8', '#ffc93c'] : ['#fff', '#fff', '#fff']; return box('sh', `<defs><mask id="${m}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140">${shape(k, '#fff')}</mask><linearGradient id="${m}g"><stop stop-color="${c[0]}" stop-opacity="0"/><stop offset=".4" stop-color="${c[1]}" stop-opacity=".9"/><stop offset=".62" stop-color="${c[1]}" stop-opacity=".9"/><stop offset="1" stop-color="${c[2]}" stop-opacity="0"/></linearGradient></defs><g mask="url(#${m})"><rect class="bd" x="-22" y="-90" width="${gold ? 60 : 42}" height="180" fill="url(#${m}g)"/></g>`); };
const kind = i => (i * 3 + 1) % 13;
const rot = r => (r(0) - .5) * 26;

/* ---------- a real paper fold ----------
   The fold is a line across the sticker at distance d from its centre, square to direction a. Paper past the line is cut from the
   front and shown mirrored in the line as the darker underside. All of it is linear in d, so the browser can play it on a spring. */
const H = 160;
function half(d, a, s) { const x = Math.cos(a), y = Math.sin(a), p = (m, t) => `${n1(50 + m * x - t * y)}% ${n1(50 + m * y + t * x)}%`; return `polygon(${p(d, -H)},${p(d, H)},${p(d + s * H, H)},${p(d + s * H, -H)})`; }
const flip = (d, a, o = 0) => `translate(${n1(2 * d * Math.cos(a) + o)}%,${n1(2 * d * Math.sin(a) + o * 1.6)}%) rotate(${n1(a * 360 / Math.PI)}deg) scaleX(-1)`;
function fold(s, a, from, to, play) {
  const f = s.querySelector('.f'), u = s.querySelector('.u'), us = s.querySelector('.us'), g = a * 180 / Math.PI, bd = d => `translate(${n1(50 + d * Math.cos(a))}px,${n1(50 + d * Math.sin(a))}px) rotate(${n1(g)}deg)`;
  return [play(f, [{ clipPath: half(from, a, -1) }, { clipPath: half(to, a, -1) }]),
    play(u, [from, to].map(d => ({ transform: flip(d, a), clipPath: half(d, a, 1) }))),
    play(us, [from, to].map(d => ({ transform: flip(d, a, 4), clipPath: half(d, a, 1) }))),
    play(u.querySelector('.bd'), [{ transform: bd(from) }, { transform: bd(to) }])];
}
const FLAT = 78, clean = s => s.querySelectorAll('.u,.us,.sh').forEach(e => e.remove());
const lay = (s, k) => s.insertAdjacentHTML('beforeend', under(k));
/* a fingertip smoothing the sticker down */
function smooth(s, k, a, gold, delay = 0) { if (S.calm) return; s.insertAdjacentHTML('beforeend', sheen(k, gold)); const e = s.lastChild, g = a * 180 / Math.PI, t = d => `translate(${n1(50 + d * Math.cos(a))}px,${n1(50 + d * Math.sin(a))}px) rotate(${n1(g)}deg)`; S.spring(e.querySelector('.bd'), [{ transform: t(-95) }, { transform: t(95) }], { stiffness: gold ? 60 : 110, damping: gold ? 15 : 20, delay }).finished.then(() => e.remove(), () => e.remove()); }

/* ---------- sound: paper ---------- */
const slap = (x, at = 0, v = 1, p = 1) => { x.noise({ t: .06, vol: .34 * v, f: 1900 * p, to: 380, at }); x.tone({ f: 190 * p, to: 85, t: .08, vol: .13 * v, at }); };
const tick = (x, at = 0) => x.noise({ t: .025, vol: .16, f: 3400, q: 1.2, type: 'bandpass', at });

/* ---------- decor ---------- */
const starSvg = ([x, y, s, c, n, seed], tw) => `<svg class="st${tw ? ' tw' : ''}" viewBox="0 0 100 100" style="${x};${y};width:${s}px;height:${s}px">${P(cut(52, 55, 46, n > 6 ? .5 : .46, n, seed), INK, 'opacity=".2"')}${P(cut(50, 50, 46, n > 6 ? .5 : .46, n, seed), c)}</svg>`;
const STARS = [['left:-16px', 'top:54px', 58, '#a3182b', 6, 3], ['right:-14px', 'top:60px', 52, BUT, 6, 11], ['right:33%', 'top:34px', 20, '#fff', 8, 5], ['right:21%', 'top:2px', 36, '#a3182b', 6, 9], ['left:-20px', 'top:39%', 46, ORA, 8, 2], ['right:-22px', 'top:47%', 54, '#a3182b', 6, 13], ['left:-13px', 'bottom:21%', 44, '#fff', 6, 8], ['right:-12px', 'bottom:26%', 36, BUT, 8, 4],
  ['left:35%', 'bottom:-16px', 48, RED, 6, 7], ['left:-12px', 'bottom:-14px', 56, BUT, 6, 15], ['right:33%', 'bottom:62px', 26, '#fff', 8, 6]];
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const edge = (c, n, seed) => uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${P(cut(52, 56, 45, n > 6 ? .5 : .46, n, seed), INK, 'opacity=".22"')}${P(cut(50, 50, 45, n > 6 ? .5 : .46, n, seed), c)}</svg>`);
const EDGE = [['#a3182b', 6, 21, 27, '-1px 17.5%'], [ORA, 8, 5, 21, '101% 38.5%'], [HOT, 6, 12, 25, '-3px 81%'], ['#a3182b', 6, 9, 26, '61% 101.2%'], [HOT, 6, 3, 22, '79% -2px'], [ORA, 8, 14, 20, '21% 101%'], [RED, 6, 17, 24, '101.5% 79%']];

/* ---------- logo: one line of fat letters cut from a single sheet ---------- */
const word = a => `<text x="400" y="98" text-anchor="middle" font-size="100" letter-spacing="-5" rotate="-7 5 -4 6 -3 -6 4 -5 7" dy="4 -7 6 -5 5 -5 6 -5 4" ${a}>SKAUPINGO</text>`;
const logo = `<svg viewBox="0 0 800 128" class="lg">${G('translate(3 9)', word(`fill="${INK}" stroke="${INK}" stroke-width="25" stroke-linejoin="round" opacity=".3"`))}${word('fill="#fff" stroke="#fff" stroke-width="25" stroke-linejoin="round"')}${G('translate(5 5)', word(`fill="${PINK}"`))}${word(`fill="${RED}"`)}</svg><svg class="lh" viewBox="0 0 100 100">${front(0).replace(/<\/?svg[^>]*>/g, '')}</svg>`;

/* picker poster */
const mini = (k, x, y, s, a) => G(`translate(${x} ${y}) rotate(${a}) scale(${s / 100}) translate(-50 -50)`, front(k).replace(/<\/?svg[^>]*>/g, '').replace(/stj-ds/g, 'stj-dt'));
const thumb = `<svg viewBox="0 0 124 158"><rect width="124" height="158" fill="${PINK}"/>${G('rotate(3 62 84)', `<rect x="13" y="22" width="98" height="122" rx="4" fill="${SKY}"/>`)}<rect x="12" y="20" width="100" height="124" rx="4" fill="${CRE}"/><ellipse cx="62" cy="82" rx="42" ry="40" fill="#ffd3df" opacity=".7"/><path d="M17 25H107V139H17ZM47 25V139M77 25V139M17 63H107M17 101H107" fill="none" stroke="${RED}" stroke-width="1.500"/>${P(cut(12, 16, 13, .46, 6, 3), '#a3182b')}${P(cut(108, 144, 14, .46, 6, 11), BUT)}${P(cut(16, 146, 8, .5, 8, 5), ORA)}${P(cut(62, 9, 6, .5, 8, 6), '#fff')}${mini(0, 98, 32, 54, 12)}${mini(9, 36, 52, 52, -6)}${mini(7, 74, 88, 56, 6)}${mini(10, 34, 118, 46, -4)}</svg>`;

const q = '[data-t=stjornur]';
S.theme({
  id: 'stjornur', name: 'Límmiðar', bar: PINK, fonts: 'family=Chango&family=Fira+Sans+Condensed:wght@500;700;800',
  fit: { w: .86, h: .5 }, ratio: 1.44, ratioMin: .9,
  css: `
${q}{--bg:${PINK};--ink:${INK};--accent:#c92a20;--accent-ink:#fff;--btn:${INK};--btn-ink:#fff;--alt:#fff;--alt-ink:${INK};--sheet:${CRE};--sheet-ink:${INK};--sheet-dim:#8a4552;--field:#fff;--field-ink:${INK};--line:rgba(201,42,32,.2);--fd:Chango,'Arial Black',system-ui;--ft:'Fira Sans Condensed','Avenir Next Condensed',system-ui;--r:15px;--pad:17px;--gap:1.6px;--party:#d92f27;--party-ink:${INK}}
${q} #decor{background:${uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 84">${P(cut(20, 22, 7, .46, 6, 4), '#fbaacd')}${P(cut(62, 64, 7, .46, 6, 9), '#fbaacd')}${P(cut(60, 18, 3.5, .5, 5, 2), '#fbaacd')}${P(cut(18, 62, 3.5, .5, 5, 6), '#fbaacd')}</svg>`)} 0 0/84px 84px}
${q} .st{position:absolute;overflow:visible}
${q} .st.tw{animation:stjornur-tw 5.5s ease-in-out infinite}
@keyframes stjornur-tw{0%,100%{transform:none}50%{transform:rotate(16deg) scale(.86)}}
${q} .pill{box-shadow:0 2px 0 rgba(91,15,30,.28)}
${q} #tag{transform:rotate(-3deg);box-shadow:0 0 0 2.500px #fff,0 3px 0 2px rgba(91,15,30,.25)}
${q} .logo{font-size:min(11.6vw,56px,8.4vh);height:1.28em;margin:4px auto 12px;width:8em;max-width:none;align-self:center}
${q} .lg{position:absolute;left:0;top:0;width:8em;height:1.28em;overflow:visible;font-family:var(--fd)}
${q} .lh{position:absolute;width:.92em;height:.92em;left:2.05em;top:-.55em;transform:rotate(9deg);overflow:visible}
${q} .grid::before{content:'';position:absolute;inset:-9px;background:${CRE};border-radius:7px;z-index:-1;box-shadow:0 1px 0 #e7cdb4,0 10px 22px rgba(91,15,30,.28)}
${q} .grid::after{content:'';position:absolute;inset:-14px;z-index:1;pointer-events:none;background:${EDGE.map(e => `${edge(e[0], e[1], e[2])} ${e[4]}/${e[3]}px ${e[3]}px no-repeat`).join(',')}}
${q} .c .bg{box-shadow:0 0 0 1.6px ${RED};background:${CRE} radial-gradient(closest-side,rgba(247,120,150,.42),rgba(250,150,175,.2) 52%,rgba(255,246,228,0)) var(--gx,0) var(--gy,0)/500% 500%}
${q} .c .hint{color:#a3182b;opacity:1}
${q} .c.e .bg::after{content:'';position:absolute;left:14%;right:14%;top:50%;padding-top:72%;transform:translateY(-50%) rotate(calc(var(--r0)*70deg));background:${uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${cut(50, 50, 46, .56, 6, 3)}" fill="#ffc9d8" stroke="#ffc9d8" stroke-width="5" stroke-linejoin="round"/></svg>`)} center/contain no-repeat}
${q} .c.e .hint{opacity:1;color:${INK}}
${q} .board{padding:8px 0 10px}
${q} .sheet .board{padding:10px 9px 14px}
${q} .c .mk{z-index:auto}
${q} .mk .w{z-index:0}
${q} .mk .s{z-index:2}
${q} .mk .gh,${q} .mk .fl{z-index:1}
${q} .c .txt{z-index:1}
${q} .c.x .hint{visibility:hidden}
${q} .c.x .txt{display:block;inset:auto auto 0 50%;width:max-content;translate:-50% 0;rotate:calc((var(--r1) - .5)*7deg);z-index:3;background:#fff;border-radius:4px;padding:2px 5px 2.500px;line-height:1.04;font-size:min(var(--fs,12px),calc(var(--cw,70px)*.195));box-shadow:0 0 0 .8px rgba(91,15,30,.16),0 2px 3px rgba(91,15,30,.38)}
${q} .mk .w{position:absolute;inset:0;overflow:hidden}
${q} .c.w .mk .w{background-color:#ffc02e!important;transition:background-color .25s 1s}
${q} .c.w .mk .w::before{opacity:1;transition:opacity .25s 1s}
${q} .mk .w::before{content:'';opacity:0;position:absolute;inset:-60%;background:repeating-conic-gradient(rgba(255,255,255,.5) 0 9deg,transparent 0 20deg)}
${q} .mk .s{position:absolute;left:50%;top:calc(var(--cw,70px)*-.07);width:calc(var(--cw,70px)*1.02);height:calc(var(--cw,70px)*1.02);margin-left:calc(var(--cw,70px)*-.51)}
${q} .s svg,${q} .bs svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
${q} .us{opacity:.24}
${q} .gh{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 var(--fs)/1.1 var(--ft);white-space:pre-line}
${q} .fl{position:absolute;left:50%;top:44%;width:0;height:0}
${q} .fl svg{position:absolute;left:-75px;top:-75px;width:150px;height:150px}
${q} .sq{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:8;pointer-events:none}
${q} .btn{box-shadow:0 0 0 3px #fff,0 5px 0 2px rgba(91,15,30,.26)}
${q} #acts{gap:13px;padding:3px 3px 5px 0}
${q} #acts .btn{font-size:16px;padding:8px 16px}
${q} #acts .btn.hot{font-size:18px;padding:8px 15px}
${q} #msg{font-size:17px;font-weight:700}
${q} #msg .num{font-size:25px}
${q} .panel{box-shadow:0 0 0 5px #fff,0 16px 40px rgba(91,15,30,.35);transform:rotate(-1.2deg)}
${q} .panel label{font-size:24px}
${q} .panel::before,${q} .panel::after{content:'';position:absolute;width:54px;height:54px;top:-26px;left:-18px;background:${edge('#a3182b', 6, 21)} center/contain no-repeat}
${q} .panel::after{left:auto;right:-14px;top:auto;bottom:-20px;width:46px;height:46px;background-image:${edge(ORA, 8, 5)}}
${q} .sheet .btn{font-size:17px}
${q} .sheet .btn.alt{background:#fff}
${q} .sheet h2{font-size:24px;color:#c92a20}
${q} dialog{--dim:.42}
${q} #party .in{gap:13px}
${q} #pt{font-size:min(17.500vw,92px);color:${HOT};position:relative;line-height:1.2}
${q} #pt svg{display:block;width:5.4em;max-width:none;margin:0 -1em;overflow:visible}
${q} #pw{font-size:min(7.500vw,34px);background:#fff;padding:5px 18px 7px;border-radius:9px;rotate:-2deg;box-shadow:0 4px 9px rgba(91,15,30,.35)}
${q} #pl{gap:8px;justify-items:center;font-size:19px}
${q} #pl li{background:#fff;padding:3px 12px 5px;border-radius:6px;box-shadow:0 3px 6px rgba(91,15,30,.32);rotate:1.500deg}
${q} #pl li:nth-child(odd){rotate:-1.500deg}
${q} #party .btn{background:${BUT};color:${INK};font-size:20px}
${q} .sun{position:absolute;inset:-40%;background:repeating-conic-gradient(from 5deg at 50% 46%,rgba(255,140,120,.3) 0 9deg,transparent 0 18deg)}
${q} .bs{position:absolute;margin:-52px 0 0 -52px;width:104px;height:104px}
@media (min-height:760px){${q} .logo{margin:10px auto 20px}}
@media (max-height:560px){${q} .logo{font-size:26px;margin:-41px auto 6px;left:17px}${q} .lh{width:.7em;height:.7em;left:2.16em;top:-.3em}${q} #bar{padding-top:10px}}
@media (prefers-reduced-motion:reduce){${q} .st.tw{animation:none}}`,
  decor: STARS.map((s, i) => starSvg(s, i === 1 || i === 6)).join(''),
  logo, thumb, partyDecor: '<div class="sun"></div>',
  cell(b, { row, col }) { b.style.setProperty('--gx', col * 25 + '%'); b.style.setProperty('--gy', row * 25 + '%'); },
  mark: ({ i, r }) => `<i class="w" style="background-color:${K[kind(i)][2]}"></i><i class="s" style="transform:translate(${n1((r(1) - .5) * 8)}%,${n1((r(2) - .5) * 5)}%) rotate(${n1(rot(r))}deg)">${front(kind(i))}</i>`,

  stamp(b, { i, r, mk, fx, spring, sfx, wait, calm, board }) {
    const s = mk.querySelector('.s'), w = mk.querySelector('.w'), t = b.querySelector('.txt'), k = kind(i), rest = s.style.transform; if (calm) return;
    const side = r(3) > .5 ? 1 : -1, a = (side > 0 ? -42 : -138) * Math.PI / 180 + (r(4) - .5) * .4;
    const g = document.createElement('span'); g.className = 'gh'; g.textContent = t.textContent; mk.prepend(g);
    b.style.zIndex = 6; t.getAnimations().forEach(x => x.cancel()); lay(s, k); tick(sfx);
    w.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 400 });
    spring(t, [{ scale: '.2', opacity: 0 }, { opacity: 1, offset: .35 }, { scale: '1', opacity: 1 }], { stiffness: 520, damping: 17, delay: 215 });
    const go = (e, f) => e.animate(f, { duration: 115, easing: 'cubic-bezier(.45,0,.85,.55)', fill: 'forwards' });
    const fly = go(s, [{ transform: `translate(${side * 26}%,-44%) ${rest} rotate(${side * 30}deg) scale(1.55)`, opacity: .6 }, { opacity: 1, offset: .15 }, { transform: `${rest} rotate(${side * 9}deg) scale(1.02)`, opacity: 1 }]);
    const curl = fold(s, a, 24, 15, go);
    wait(115).then(() => {
      if (!s.isConnected || mk.dataset.busy) return; g.remove(); fly.cancel(); curl.forEach(x => x.cancel()); w.getAnimations().forEach(x => x.cancel());
      slap(sfx); sfx.noise({ t: .17, vol: .05, f: 2200, to: 5200, q: 1.5, type: 'bandpass', at: .16 });
      spring(s, [{ transform: `${rest} rotate(${side * 9}deg) scale(.94)` }, { transform: rest }], { stiffness: 260, damping: 11 }).finished.then(() => { b.style.zIndex = ''; }, () => {});
      Promise.all(fold(s, a, 15, FLAT, (e, f) => spring(e, f, { stiffness: 330, damping: 33 })).map(x => x.finished)).then(() => s.querySelectorAll('.u,.us').forEach(e => e.remove()), () => {});
      spring(w, [{ clipPath: `circle(10% at ${50 - side * 22}% 58%)` }, { clipPath: `circle(150% at ${50 - side * 22}% 58%)` }], { stiffness: 190, damping: 28 });
      smooth(s, k, a, false, 150); fx.shake(board, 2.500);
      const c = fx.at(b), col = [ORA, '#a3182b', HOT, BUT, '#fff'];
      for (const [an, n] of [[Math.PI, 6], [0, 6], [Math.PI / 2, 4], [-Math.PI / 2, 5]]) fx.burst({ x: c.x + Math.cos(an) * c.w * .44, y: c.y + Math.sin(an) * c.h * .4, n, angle: an, arc: 1.3, colors: col, shapes: ['star', 'star4'], speed: [90, 270], size: [3, 6.500], life: [.4, .75], gravity: 380, drag: 3.200 });
    });
  },

  unmark(b, { i, r, mk, spring, sfx, wait, calm, grid }) {
    const s = mk.querySelector('.s'), w = mk.querySelector('.w'), t = b.querySelector('.txt'), k = kind(i); grid.querySelector('.sq')?.remove(); if (calm || !s) return Promise.resolve();
    const side = r(3) > .5 ? 1 : -1, a = (side > 0 ? 48 : 132) * Math.PI / 180, rest = s.style.transform, y0 = t.offsetTop + t.offsetHeight / 2; mk.querySelector('.gh')?.remove();
    [s, w, t].forEach(e => e.getAnimations({ subtree: true }).forEach(x => x.cancel())); clean(s); lay(s, k); b.style.zIndex = 6;
    sfx.noise({ t: .26, vol: .2, f: 700, to: 5200, q: 2.200, type: 'bandpass' }); for (let j = 0; j < 4; j++) tick(sfx, .03 + j * .045); sfx.tone({ f: 260, to: 620, t: .2, vol: .035, type: 'triangle', at: .04 });
    fold(s, a, 58, -26, (e, f) => spring(e, f, { stiffness: 190, damping: 27, keep: true }));
    const out = s.animate([{ transform: rest, opacity: 1, easing: 'cubic-bezier(.3,0,.7,.6)' }, { transform: `translate(${-side * 4}%,-8%) ${rest} rotate(${-side * 5}deg) scale(1.1)`, opacity: 1, offset: .5, easing: 'cubic-bezier(.4,0,.9,.7)' }, { opacity: 1, offset: .72 }, { transform: `translate(${-side * 60}%,-105%) ${rest} rotate(${-side * 48}deg) scale(1.28)`, opacity: 0 }], { duration: 350, fill: 'forwards' });
    spring(w, [{ clipPath: `circle(125% at ${50 + side * 50}% 0%)` }, { clipPath: `circle(0% at ${50 + side * 50}% 0%)` }], { stiffness: 260, damping: 34, delay: 50, keep: true });
    Promise.resolve().then(() => spring(t, [{ transform: `translateY(${n1(y0 - t.offsetTop - t.offsetHeight / 2)}px)` }, { transform: 'none' }], { stiffness: 360, damping: 21, delay: 60 }));
    return out.finished.finally(() => { b.style.zIndex = ''; });
  },

  line(cells, { fx, spring, sfx, wait, calm, grid, board }) {
    grid.querySelector('.sq')?.remove(); if (calm) return; const N = cells.length;
    cells.forEach(async (b, j) => {
      const s = b.querySelector('.s'); if (!s) return; const rest = s.style.transform, k = kind(+b.dataset.i), t = b.querySelector('.txt'), d = j % 2 ? 1 : -1;
      await wait(j * 125); if (!s.isConnected || !b.classList.contains('w')) return; b.style.zIndex = 7; tick(sfx);
      const up = s.animate([{ transform: `translateY(0px) ${rest} rotate(0deg) scale(1)`, easing: 'cubic-bezier(.15,.7,.4,1)' }, { transform: `translateY(-46px) ${rest} rotate(${d * 215}deg) scale(1.62)`, offset: .56, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: `translateY(0px) ${rest} rotate(${d * 360}deg) scale(1)` }], { duration: 430 });
      spring(t, [{ scale: '1', opacity: 1 }, { scale: '.8', opacity: 1 }], { stiffness: 400, damping: 30 });
      await wait(425); if (!s.isConnected || b.querySelector('.mk').dataset.busy) return; up.cancel(); t.getAnimations().forEach(x => x.cancel()); if (!b.classList.contains('w')) { b.style.zIndex = ''; return; } slap(sfx, 0, 1, 1 + j * .16); fx.shake(board, 3);
      spring(s, [{ transform: `${rest} scale(.86)` }, { transform: rest }], { stiffness: 300, damping: 10 }); spring(t, [{ scale: '1.3' }, { scale: '1' }], { stiffness: 420, damping: 13 }); smooth(s, k, -.7, true, 40);
      const f = document.createElement('i'); f.className = 'fl'; f.innerHTML = `<svg viewBox="0 0 100 100">${P(S.star(50, 50, 50, 24, 16), '#ffc02e')}${P(S.star(50, 50, 36, 17, 16, 11), '#fff2b0')}</svg>`; s.before(f);
      f.animate([{ transform: 'scale(.2) rotate(-20deg)', opacity: 1 }, { transform: 'scale(1) rotate(6deg)', opacity: 1, offset: .4 }, { transform: 'scale(1.12) rotate(14deg)', opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' }).finished.then(() => f.remove(), () => f.remove());
      const c = fx.at(b); fx.burst({ x: c.x, y: c.y, n: 16, colors: ['#ffc02e', '#ffe58a', '#fff', ORA], shapes: ['star', 'star4', 'strip'], speed: [140, 340], size: [3, 7], life: [.5, .95], flip: true }); wait(700).then(() => { b.style.zIndex = ''; });
    });
    /* the squiggle: a loop of felt pen between the four */
    const p = cells.map(b => [b.offsetLeft + b.offsetWidth / 2, b.offsetTop + b.offsetHeight * .36]), A = p[0], B = p[N - 1], len = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / len, uy = (B[1] - A[1]) / len, st = len / (N - 1); let d = '';
    for (let q = -.2; q <= N - .8; q += .02) { const o = Math.cos(q * Math.PI * 2) * st * -.17, l = q * st + Math.sin(q * Math.PI * 2) * st * .265; d += (d ? 'L' : 'M') + n1(A[0] + ux * l - uy * o) + ' ' + n1(A[1] + uy * l + ux * o); }
    wait(640).then(() => { if (!cells[0].classList.contains('w')) return; const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('class', 'sq'); v.innerHTML = [['#fff', 11.500], ['#c92a20', 6]].map(([c, w]) => `<path d="${d}" pathLength="100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 110"/>`).join(''); grid.append(v);
      sfx.noise({ t: .5, vol: .05, f: 2600, to: 4200, q: 3, type: 'bandpass' });
      Promise.all([...v.children].map(e => e.animate([{ strokeDashoffset: 101, easing: 'cubic-bezier(.4,0,.3,1)' }, { strokeDashoffset: 0, offset: .34 }, { strokeDashoffset: 0, offset: .74, easing: 'cubic-bezier(.5,0,.6,1)' }, { strokeDashoffset: -101 }], { duration: 2300, fill: 'both' }).finished)).then(() => v.remove(), () => v.remove()); });
  },

  enter({ spring, decor }) { [...decor.children].forEach((e, i) => { if (!e.classList.contains('tw')) spring(e, [{ transform: 'scale(0) rotate(-120deg)' }, { transform: 'none' }], { stiffness: 260, damping: 13, delay: 120 + i * 45 }); }); },
  leave() { bomb++; },

  party({ fx, spring, sfx, root, decor, calm }) {
    const my = ++bomb, W = innerWidth, Hh = innerHeight, pt = root.querySelector('#pt'), title = pt.textContent, tx = a => `<text x="270" y="96" text-anchor="middle" font-size="100" rotate="-6 5 -4 6 -5 8" dy="3 -6 6 -6 5 -4" ${a}>${title}</text>`;
    pt.innerHTML = `<svg viewBox="0 0 540 122" role="img" aria-label="${title}">${G('translate(4 10)', tx(`fill="${INK}" stroke="${INK}" stroke-width="26" stroke-linejoin="round" opacity=".35"`))}${tx('fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round"')}${G('translate(5 5)', tx(`fill="${ORA}"`))}${tx(`fill="${RED}"`)}</svg>`;
    decor.querySelectorAll('.bs').forEach(e => e.remove());
    const keep = ['pt', 'pw', 'pl', 'pb'].map(id => root.querySelector('#' + id)).filter(e => e.offsetHeight).map(e => { let w = e.offsetWidth; if (e.id === 'pl') w = Math.max(...[...e.children].map(c => c.offsetWidth)); return { x: W / 2, y: e.offsetTop + e.offsetHeight / 2, w: w / 2, h: e.offsetHeight / 2 }; });
    const cols = Math.max(5, Math.round(W / 68)), rows = Math.round(Hh / 68), list = [];
    for (let y = 0; y <= rows; y++) for (let x = 0; x <= cols; x++) { const X = (x + (y % 2 ? .5 : 0)) * W / cols + (Math.random() - .5) * 18, Y = y * Hh / rows + (Math.random() - .5) * 18; if (X > W + 30) continue; if (keep.some(k => Math.abs(X - k.x) < k.w + 8 && Math.abs(Y - k.y) < k.h + 14)) continue; list.push([X, Y, Math.random()]); }
    list.sort((a, b) => a[2] - b[2]); const n = Math.min(list.length, 70); let last = -1;
    list.slice(0, n).forEach(([X, Y], j) => {
      const e = document.createElement('i'), a = (Math.random() - .5) * 60, z = .82 + Math.random() * .34, k = (j * 5 + 2) % 13; e.className = 'bs'; e.style.cssText = `left:${X | 0}px;top:${Y | 0}px;transform:rotate(${a | 0}deg) scale(${z.toFixed(2)})`; e.innerHTML = front(k); decor.append(e); if (calm) return;
      const q = j / n, at = 340 + 1750 * q ** .85, far = [[-1, 0], [1, 0], [0, -1], [0, 1]][j % 4], rest = e.style.transform;
      e.animate([{ transform: `translate(${far[0] * W * .7}px,${far[1] * Hh * .6}px) ${rest} rotate(${(Math.random() - .5) * 260 | 0}deg) scale(2.1)`, opacity: 0 }, { opacity: 1, offset: .2 }, { transform: rest, opacity: 1 }], { duration: 260, delay: at - 260, easing: 'cubic-bezier(.35,.1,.8,.7)', fill: 'backwards' });
      setTimeout(() => { if (my !== bomb || !root.open) return; spring(e, [{ transform: `${rest} scale(.8) rotate(${a > 0 ? 9 : -9}deg)` }, { transform: rest }], { stiffness: 340, damping: 11 }); if (at - last > 95) { last = at; slap(sfx, 0, .5, .9 + Math.random() * .5); } if (j % 3 === 0) fx.burst({ x: X, y: Y, n: 7, colors: [BUT, '#fff', PINK, ORA], shapes: ['star', 'star4'], speed: [120, 280], size: [3, 7], life: [.4, .7] }); }, at);
    });
    if (calm) return; const ok = f => () => my === bomb && root.open && f();
    setTimeout(ok(() => fx.shake(pt, 6)), 420);
    setTimeout(ok(() => { for (const x of [0, 1]) fx.burst({ x: x * W, y: Hh * .78, n: 46, angle: x ? -2.15 : -1, arc: .8, colors: [BUT, '#fff', PINK, ORA, SKY], shapes: ['star', 'strip', 'curl', 'star4'], speed: [420, 900], size: [4, 9], life: [1.500, 2.600], gravity: 520, drag: 1.300, flip: true }); sfx.noise({ t: .35, vol: .2, f: 900, to: 160 }); spring(pt, [{ transform: 'scale(1.14) rotate(3deg)' }, { transform: 'none' }], { stiffness: 240, damping: 9 }); }), 2250);
    setTimeout(ok(() => fx.confetti({ n: 70, colors: [BUT, '#fff', PINK, SKY], shapes: ['star', 'strip', 'curl'] })), 1900);
  }
});
var bomb = 0;
})();
