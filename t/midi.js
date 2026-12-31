/* Happdrætti: an engraved lottery ticket, cancelled with a conductor's ticket punch. */
(() => {
const Q = '[data-t=midi]', S = window.SKP, NS = 'http://www.w3.org/2000/svg';
const INK = '#15304b', RED = '#cf3a22', PAPER = '#e2d6b8', BED = '#23211f', TAU = Math.PI * 2;
const n1 = v => { const s = (Math.round(v * 10) / 10).toString(); return s; }, n2 = v => (Math.round(v * 100) / 100).toString();
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const uri = (w, h, body, box) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="${NS}" width="${n1(w)}" height="${n1(h)}" viewBox="${box || `0 0 ${n1(w)} ${n1(h)}`}">${body}</svg>`)}")`;

/* ---------- the geometric lathe ---------- */
/* smooth closed curve through points */
const curve = p => { let d = ''; const n = p.length; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2; d += i ? `Q${n1(a[0])} ${n1(a[1])} ${n1(x)} ${n1(y)}` : `M${n1(x)} ${n1(y)}`; } const a = p[0], b = p[1]; return d + `Q${n1(a[0])} ${n1(a[1])} ${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2)}`; };
/* one unbroken line that turns q times round the centre and swings p times on the way: r = a + b cos + c cos */
function lathe({ x = 0, y = 0, a, b, c = 0, p, q, m = 0, ph = 0, sx = 1, sy = 1, k = 9 }) { const N = p * k, o = []; for (let i = 0; i < N; i++) { const t = i / N * TAU * q, r = a + b * Math.cos(p / q * t + ph) + c * Math.cos(m * t); o.push([x + Math.cos(t) * r * sx, y + Math.sin(t) * r * sy]); } return curve(o); }
const line = (d, w = .5, o = 1, c = INK, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" ${x}/>`;
/* a straight braid with a whole number of waves: three strands and a finer pair */
function braid(L, amp, pitch) { const n = Math.max(1, Math.round(L / pitch)), p = L / n, w = (a, f, P) => { let d = `M${n2(-f * P)} 0Q${n2(P / 4 - f * P)} ${n2(-2 * a)} ${n2(P / 2 - f * P)} 0`; const m = Math.ceil((L + f * P) / P * 2) - 1; for (let i = 0; i < m; i++) d += `t${n2(P / 2)} 0`; return d; }; return [w(amp, 0, p), w(amp, .5, p), w(amp, .25, p), w(amp, .75, p), w(amp * .5, 0, p / 2), w(amp * .5, .5, p / 2)]; }
/* the little sunburst that closes a corner */
const boss = (x, y, r) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${PAPER}"/>` + line(lathe({ x, y, a: r * .62, b: r * .34, p: 13, q: 5 }), .4) + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="none" stroke="${INK}" stroke-width=".7"/><path d="${S.star(x, y, r * .5, r * .17, 4)}" fill="${INK}"/>`;

/* ---------- lettering: outlines arched by hand from a fat face ---------- */
const TT = ["M15.3-.6Q18.1-.6 20.2-2.1Q22.3-3.7 22.3-6.7Q22.3-9.8 20-11.4Q17.7-12.9 13.5-13.9Q9.2-14.8 7.3-15.5Q5.4-16.3 3.6-17.5Q.2-20 .2-25.6Q.2-30.2 3.7-34.1Q7.2-38 13.4-38.9Q16.3-39.3 19.5-38.9Q22.7-38.4 23.5-38.5Q24.3-38.6 24.9-39.9L25.5-39.9L25.9-28.5L25-28.4Q22.3-33 19.4-35.6Q16.5-38.2 13.1-37.7Q9.6-37.2 7.7-35.4Q5.9-33.6 5.9-31.1Q5.9-28.6 8.1-27.5Q10.4-26.3 13.7-25.8Q16.9-25.2 18-25Q19-24.7 20.5-24.3Q22.1-23.8 23-23.2Q24-22.7 25.1-21.7Q26.2-20.8 26.8-19.7Q28.3-17 28.3-13.2Q28.3-7 24.5-3.2Q20.8 .6 14.7 .5Q11.5 .5 7.4-.3Q3.3-1.1 2.8-1Q2.1-1 1.3 .5L.6 .5L0-11.8L.9-11.9Q3.4-7.4 7.2-4.1Q11-.6 15.3-.6z", "M34.4-41.1L51.4-43.1L51.4-41.9L48.4-41.6L48.4-22.3L48.8-22.4L64.5-43.2L60.1-42.8L60.1-44L69.9-44.9L69.9-43.7L66.5-43.4L57-30.5L70.3-1.2L73.3-1.2L73.3 0L55.5 0L55.5-1.2L58.1-1.2L48.9-20.7L48.4-20.5L48.4-1.2L51.4-1.2L51.4 0L34.4 0L34.4-1.1L37.5-1.1L37.5-40.3L34.4-40z", "M97.7-1.3L93.6-15.7L82.6-15.4L78.3-1.2L82.5-1.2L82.5 0L74 0L74-1.2L76.6-1.2L90.8-47L95.4-47.3L109.4-1.3L112-1.3L112 0L93.7 0L93.7-1.3zM88.3-34.4L83.1-16.9L93.2-17.2z", "M145.7-16.1L145.7-47.8L142.1-47.7L142.1-49L150.2-49.2L150.2-47.9L147.2-47.8L147.2-16.6Q147.2-7.9 144.1-3.6Q141.1 .7 133.3 .7Q125.5 .7 121.4-3.3Q117.3-7.3 117.3-17L117.3-46.8L114.2-46.7L114.2-48L131.8-48.7L131.8-47.4L128.2-47.3L128.2-14.8Q128.2-8.4 129.9-5Q131.7-1.6 136.3-1.6Q140.8-1.6 143.3-5.2Q145.7-8.8 145.7-16.1z", "M154.7-49.3L171-49.3Q179.5-49.3 183.6-46.2Q187.7-43.1 187.7-35.2Q187.7-26.5 182.7-23.2Q178-20.2 169.6-20.2L169.1-20.2L169.1-1.3L176.1-1.3L176.1 0L165.4 0L154.7 0L154.7-1.3L158.3-1.3L158.3-48L154.7-47.9zM169.1-48L169.1-21.6L170.3-21.6Q173.7-21.6 174.9-24.4Q176.2-27.3 176.2-33.8L176.2-37.2Q176.2-43.2 175-45.6Q173.8-48 170.6-48z", "M193.2-49L210.2-48.5L210.2-47.2L207.2-47.3L207.2-1.3L210.2-1.3L210.2 0L193.2 0L193.2-1.3L196.3-1.3L196.3-47.6L193.2-47.7z", "M246.9-45.2L246.9 0L239.1 0L220-44.4L220-1.3L223.1-1.3L223.1 0L215.5 0L215.5-1.3L218.5-1.3L218.5-46.9L215.5-47L215.5-48.3L230.8-47.5L245.4-13.2L245.4-45.3L242.4-45.5L242.4-46.8L250-46.2L250-45z", "M275.6-.6Q278.3-.6 279.1-1.7Q279.8-2.9 279.8-5.5L279.8-17.6L276.3-17.8L276.3-19.1L292.3-18.4L292.3-17.1L290.1-17.2L290.1-.1L289.3-.1Q288.3-1.6 286.5-1.6Q285.7-1.6 281.8-.5Q277.9 .6 275.2 .6Q266.1 .6 261.1-5.1Q256.1-10.8 256.1-22.4Q256.1-33.9 261.3-39.8Q266.6-45.6 275.4-44.7Q278.8-44.4 282.2-43Q285.6-41.7 286.2-41.7Q286.7-41.6 287-41.8Q287.3-42.1 287.6-42.7L288.2-42.7L288.7-29.4L287.7-29.5Q285-35.6 282.2-39.3Q279.4-43 276-43.4Q267.5-44.2 267.5-25.1L267.5-20Q267.5-10.4 269.6-5.5Q271.7-.6 275.6-.6z", "M324.5-16.8L324.5-20.8Q324.5-30.7 323.5-33.5Q322.4-36.6 320.3-37.6Q319.2-38.2 317.5-38.4Q315.8-38.7 314.6-38.4Q313.4-38.1 312.6-37.1Q311.9-36 311.4-34.8Q310.9-33.6 310.6-31.4Q310.3-28.1 310.3-21.6L310.3-17.5Q310.3-10.6 310.8-7.6Q311.4-4.7 312.1-3.4Q313.9-.6 317.5-.6Q321.9-.6 323.2-4.2Q324.5-7.8 324.5-16.8zM317.4 .6Q308.1 .6 303.5-4.7Q298.9-10.1 298.9-20.3Q298.9-30.4 303.8-35.7Q308.7-40.8 317.8-39.6Q326.8-38.3 331.4-32.6Q336-27.2 336-18.2Q336-9.3 331.3-4.5Q326.7 .5 317.4 .6z"];
/* banknote capitals: ruled face, open edge, solid shade */
function title(id) { let rule = ''; for (let i = 0, y = -53; y < 3; y += 1.18, i++) rule += `<path d="M-3 ${n2(y)}H342" stroke-width="${n2(.42 + .5 * clamp((y + 50) / 46))}"/>`;
  const all = TT.join(''), sh = [3, 2.5, 2, 1.5].map(k => `<path d="${all}" transform="translate(${k} ${k})"/>`).join('');
  return `<svg viewBox="-3 -53 343 58" aria-hidden="true"><defs><clipPath id="${id}"><path d="${all}"/></clipPath></defs><g fill="${INK}">${sh}</g><path d="${all}" fill="${PAPER}" stroke="${PAPER}" stroke-width="1.9"/><g clip-path="url(#${id})" stroke="${INK}">${rule}</g><path d="${all}" fill="none" stroke="${INK}" stroke-width=".85"/></svg>`; }

/* ---------- punch shapes ---------- */
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;
const SH = [S.star(0, .6, 11.2, 4.9, 5), 'M0 9.5C-6 4.5-10.3 1-10.3-4A5.3 5.3 0 0 1 0-5.7A5.3 5.3 0 0 1 10.3-4C10.3 1 6 4.5 0 9.5z', disc(0, -5, 4.7) + disc(-5, 2, 4.7) + disc(5, 2, 4.7) + 'M-2.5-1.5H2.5L1.6 4L3.6 10H-3.6L-1.6 4z', 'M0-10C5.3-10 6.7-5 6.7-1C6.7 3 8.2 4.2 9.6 6.2H-9.6C-8.2 4.2-6.7 3-6.7-1C-6.7-5-5.3-10 0-10z' + disc(0, 7.4, 2.7), 'M-10 7.5V-5.5L-4.9-.6L0-9L4.9-.6L10-5.5V7.5z', 'M3.5-10A10.2 10.2 0 1 0 9.5 5.5A8.6 8.6 0 0 1 3.5-10z'];
/* a hole: raised lip, cut wall, and the table underneath */
const hole = d => uri(64, 64, `<defs><clipPath id="c"><path d="${d}"/></clipPath><clipPath id="e"><path d="${d}" transform="translate(-.9 -1.1)"/></clipPath></defs><path d="${d}" fill="none" stroke="#fffbea" stroke-opacity=".8" stroke-width="1.8" transform="translate(-.35 -.45)"/><path d="${d}" fill="none" stroke="#6f5a2c" stroke-opacity=".38" stroke-width="1.8" transform="translate(.7 .8)"/><g clip-path="url(#c)"><path d="${d}" fill="#f6edd6"/><g clip-path="url(#e)"><path d="${d}" fill="#0b0a09"/><path d="${d}" fill="#191715" transform="translate(1.2 1.7)"/><path d="${d}" fill="${BED}" transform="translate(2.3 3.3)"/></g></g><path d="${d}" fill="none" stroke="#5d4d28" stroke-opacity=".7" stroke-width=".4"/>`, '-16 -16 32 32');
/* the piece that was cut out, with its share of the printing */
const chad = (d, k, c) => { const q = SH.indexOf(d); return `<svg viewBox="-16 -16 32 32"><defs><clipPath id="mi-q${q}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#000" opacity=".38" transform="translate(1 1.7)"/><path d="${d}" fill="#b3a47d" transform="translate(.4 .8)"/><path d="${d}" fill="${c || (k % 3 == 1 ? '#efe6cd' : PAPER)}"/>${c || k % 3 == 1 ? '' : `<path d="M-12-6.5${'q3-2 6 0t6 0t6 0t6 0m-24 3.6'.repeat(4)}" fill="none" clip-path="url(#mi-q${q})" stroke="${k % 3 ? INK : RED}" stroke-width="${k % 3 ? .8 : 1.6}"/>`}</svg>`; };

/* ---------- paper ---------- */
let ready = 0;
function prep() {
  if (ready) return; ready = 1; const R = rng(1927), s = 256, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'), im = x.createImageData(s, s), d = im.data;
  const grid = (m) => { const g = Float32Array.from({ length: m * m }, R), k = m / s; return (X, Y) => { X *= k; Y *= k; const a = X | 0, b = Y | 0; let u = X - a, v = Y - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const A = (a + 1) % m, B = (b + 1) % m; return (g[a + b * m] * (1 - u) + g[A + b * m] * u) * (1 - v) + (g[a + B * m] * (1 - u) + g[A + B * m] * u) * v - .5; }; }, g1 = grid(5), g2 = grid(28), g3 = grid(110);
  for (let j = 0, i = 0; j < s; j++) for (let k = 0; k < s; k++, i += 4) { const m = g1(k, j) * 5 + g2(k, j) * 5 + g3(k, j) * 11 + (R() - .5) * 7, w = g2(j, k) * 3; d[i] = 226 + m + w; d[i + 1] = 214 + m; d[i + 2] = 184 + m - w; d[i + 3] = 255; }
  x.putImageData(im, 0, 0); const wrap = f => { for (const dx of [0, -s, s]) for (const dy of [0, -s, s]) { x.save(); x.translate(dx, dy); f(); x.restore(); } };
  for (let i = 0; i < 150; i++) { const X = R() * s, Y = R() * s, t = R() * TAU, l = 4 + R() * 13, k = (R() - .5) * 8; x.strokeStyle = R() < .55 ? `rgba(255,252,236,${.14 + R() * .26})` : `rgba(104,82,40,${.05 + R() * .13})`; x.lineWidth = .4 + R() * .5; wrap(() => { x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + Math.cos(t) * l / 2 + k, Y + Math.sin(t) * l / 2 - k, X + Math.cos(t) * l, Y + Math.sin(t) * l); x.stroke(); }); }
  for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(120,78,30,${.12 + R() * .2})`; x.beginPath(); x.arc(4 + R() * (s - 8), 4 + R() * (s - 8), .3 + R() * .6, 0, 7); x.fill(); }
  const st = document.createElement('style'); st.textContent = `${Q}{--mi-paper:url(${c.toDataURL('image/jpeg', .88)})}`; document.head.append(st);
}

/* ---------- squares ---------- */
/* old lotto cards: corners bitten out with a round punch */
const notch = (w, h, r, i) => `M${n2(r)} ${i}H${n2(w - r)}A${n2(r - i)} ${n2(r - i)} 0 0 0 ${n2(w - i)} ${n2(r)}V${n2(h - r)}A${n2(r - i)} ${n2(r - i)} 0 0 0 ${n2(w - r)} ${n2(h - i)}H${n2(r)}A${n2(r - i)} ${n2(r - i)} 0 0 0 ${i} ${n2(h - r)}V${n2(r)}A${n2(r - i)} ${n2(r - i)} 0 0 0 ${n2(r)} ${i}z`;
/* waving lines that swell towards the edge of the square and thin out behind the words */
function swell(w, h, v, thin, fat, q0 = .4) { let d = ''; const P = 3.05, a = v == 1 ? 2.6 : 1.7, L = w / (v == 2 ? 1.5 : 2.5), st = 3.2; for (let y = -4; y < h + 5; y += P) { let up = '', dn = ''; for (let x = 0; x <= w + st; x += st) { const Y = y + a * Math.sin(x / L * TAU + v * 2 + (v == 1 ? y / h * 5 : 0)), q = Math.max(Math.abs(x / w - .5), Math.abs(Y / h - .5)) * 2, t = Math.max(0, thin + (fat - thin) * clamp((q - q0) / (1 - q0))); up += `${x ? 'L' : 'M'}${n1(x)} ${n2(Y - t)}`; dn = `L${n1(x)} ${n2(Y + t)}` + dn; } d += up + dn + 'z'; } return d; }
function squares(host, w, h) {
  const r = Math.min(8, w * .11), out = notch(w, h, r, .5), inn = notch(w, h, r + 1.6, 2.6), set = (k, v) => host.style.setProperty(k, v), clip = `<defs><clipPath id="k"><path d="${notch(w, h, r, .2)}"/></clipPath></defs>`;
  set('--mi-f', uri(w, h, `<path d="${out}" fill="#efe5cb" fill-opacity=".42"/>` + line(out, .95) + line(inn, .4, .8)));
  set('--mi-e', uri(w, h, line(lathe({ x: w / 2, y: h / 2, a: w * .335, b: w * .062, p: 41, q: 9, k: 9 }), .4, .5) + line(lathe({ x: w / 2, y: h / 2, a: w * .335, b: w * .062, p: 41, q: 9, k: 9, ph: Math.PI }), .4, .3)));
  for (let v = 0; v < 3; v++) set('--mi-t' + v, uri(w, h, clip + `<g clip-path="url(#k)"><rect width="100%" height="100%" fill="#eeae90"/><path d="${swell(w, h, v, .3, .75)}" fill="#e48d6d"/><path d="${swell(w, h, v, -.25, 1.5, .8)}" fill="${RED}"/></g>` + line(out, 1.1, 1, '#a92a16')));
  set('--mi-g', uri(w, h, clip + `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c79d48"/><stop offset=".22" stop-color="#e8cb7e"/><stop offset=".45" stop-color="#d3ac57"/><stop offset=".68" stop-color="#e5c676"/><stop offset="1" stop-color="#c0963f"/></linearGradient></defs><g clip-path="url(#k)"><rect width="100%" height="100%" fill="url(#g)"/><path d="${swell(w, h, 1, .12, .5)}" fill="#8a6418" opacity=".55"/></g>` + line(notch(w, h, r + 1.6, 2.6), .6, .8, '#6d4c10') + line(out, .9, 1, '#7a5613')));
}

/* ---------- the ticket ---------- */
const boards = new Map(); let own = null; // board -> state; own = the player's ticket
const FACE = '"Abril Fatface",Georgia,serif';
/* heights of a big soft 20/27, so the ground lines can bend round it */
function relief(w, h) { const c = document.createElement('canvas'), k = .25; c.width = w * k; c.height = h * k; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.textAlign = 'center'; const s = Math.min(h * .62, w * .66) * k; x.font = `400 ${s}px ${FACE}`; const W = w * k, H = h * k; x.fillText('20', W / 2, H * .46, W * .94); x.fillText('27', W / 2, H * .955, W * .94); let d = x.getImageData(0, 0, c.width, c.height).data, a = new Float32Array(c.width * c.height); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3] / 255; const cw = c.width, ch = c.height;
  for (let n = 0; n < 2; n++) { const b = new Float32Array(a.length); for (let j = 1; j < ch - 1; j++) for (let i = 1; i < cw - 1; i++) { let q = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) q += a[(j + v) * cw + i + u]; b[j * cw + i] = q / 9; } a = b; }
  return (X, Y) => { X *= k; Y *= k; const i = X | 0, j = Y | 0; if (X < 0 || Y < 0 || i >= cw - 1 || j >= ch - 1) return 0; const u = X - i, v = Y - j, p = j * cw + i; return (a[p] * (1 - u) + a[p + 1] * u) * (1 - v) + (a[p + cw] * (1 - u) + a[p + cw + 1] * u) * v; }; }
function outline(w, h) { const n = Math.round((w - 8) / 7.4), p = w / n, R = rng(31); let d = 'M0 2'; for (let i = 0; i < n; i++) { const t = (p - 4.9) / 2, j = R() * .9 - .3, e = R() * .9 - .3; d += `L${n2(i * p + .3)} ${n2(1.1 + j)}L${n2(i * p + t)} ${n2(1 + e)}a2.45 2.6 0 0 0 4.9 0`; } return d + `L${n2(w)} 1.4V${h - 1}L${w - 1} ${h}H1L0 ${h - 1}z`; }
/* blind embossing: the same drawing lit from one side, no ink */
const emboss = (d, w = .8) => `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#6b5526" stroke-opacity=".55" stroke-width="${w}" transform="translate(.55 .65)"/><path d="${d}" stroke="#fffdf2" stroke-width="${w}" transform="translate(-.4 -.5)"/><path d="${d}" stroke="#e4d9bc" stroke-width="${w * .8}"/></g>`;
function drySeal(x, y, r) { let rays = ''; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, q = r * (i % 2 ? .8 : .84); rays += `M${n2(x + Math.cos(a) * r * .62)} ${n2(y + Math.sin(a) * r * .62)}L${n2(x + Math.cos(a) * q)} ${n2(y + Math.sin(a) * q)}`; } let rim = []; for (let i = 0; i < 160; i++) { const a = i / 160 * TAU, q = r + Math.cos(i / 160 * TAU * 40) * r * .035; rim.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
  return `<path d="${curve(rim)}" fill="#efe4c9" fill-opacity=".5"/>` + emboss(curve(rim), 1.1) + emboss(disc(x, y, r * .9).replace(/M(\S+)/, (m, v) => 'M' + n2(+v)), .7) + emboss(rays, .6) + emboss(S.star(x, y + r * .02, r * .5, r * .2, 5), .9); }
function ticket(st) {
  const { b, app, grid } = st, logo = app.querySelector('.logo'), bw = b.clientWidth, gx = grid.offsetLeft, gy = grid.offsetTop, gw = grid.offsetWidth, gh = grid.offsetHeight, lt = logo.offsetTop - b.offsetTop, lh = logo.offsetHeight, top = lt - 17, x0 = -9, w = bw + 18, h = b.clientHeight - top;
  if (w < 60 || h < 60) return; const Y = y => y - top, X = x => x - x0, edge = outline(w, h), R = rng(st.seed), no = String(100000 + (R() * 899999 | 0)).slice(0, 6); st.no = no;
  /* ground: ruled waves pushed up by the hidden year */
  const H = relief(gw, gh); let g = ''; for (let y = 5; y < h - 2; y += 3.1) { let d = ''; for (let x = 4; x <= w - 3; x += 4) { const v = H(x - X(gx), y - Y(gy)), Z = y + 1.5 * Math.sin(x / 46 * TAU / 2 + y * .03) - v * 6.4; d += `${d ? 'L' : 'M'}${n1(x)} ${n1(Z)}`; } g += d; }
  let s = `<defs><clipPath id="mi-ed"><path d="${edge}"/></clipPath><radialGradient id="mi-fx"><stop stop-color="#8a5a22" stop-opacity=".3"/><stop offset=".5" stop-color="#8a5a22" stop-opacity=".13"/><stop offset="1" stop-color="#8a5a22" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#mi-ed)">`;
  s += line(g, .5, .33); for (let i = 0; i < 9; i++) s += `<circle cx="${n1(R() * w)}" cy="${n1(R() * h)}" r="${n1(2 + R() * R() * 15)}" fill="url(#mi-fx)" opacity="${n2(.35 + R() * .5)}"/>`;
  /* oval lace behind the title */
  const cx = w / 2, ty = Y(lt + lh * .5), ry = lh * .5 + 9, o = { x: cx, y: ty, sx: w * .455 / 100, sy: ry / 100 };
  s += line(lathe({ ...o, a: 78, b: 20, p: 71, q: 13, k: 8 }), .4, .5) + line(lathe({ ...o, a: 60, b: 17, p: 59, q: 11, k: 8 }), .4, .4) + line(lathe({ ...o, a: 34, b: 20, p: 37, q: 9, k: 8 }), .4, .3);
  /* frame: rail, braid, rail, and a boss in every corner */
  const m = 3.4, B = 7.6, t0 = 6.6, L = m + B / 2, rw = w - 2 * L, rh = h - t0 - B / 2 - L, q = (x, y, len, rot) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${rot})">${braid(len, 2.75, 11).map((d, i) => line(d, i < 4 ? .5 : .35, 1)).join('')}</g>`, Yt = t0 + B / 2, Yb = h - L;
  s += `<path d="M${m} ${t0}H${n2(w - m)}V${n2(h - m)}H${m}zM${n2(m + B)} ${n2(t0 + B)}V${n2(h - m - B)}H${n2(w - m - B)}V${n2(t0 + B)}z" fill="${PAPER}" fill-rule="evenodd"/><clipPath id="mi-bd"><path d="M${m} ${t0}H${n2(w - m)}V${n2(h - m)}H${m}zM${n2(m + B)} ${n2(t0 + B)}V${n2(h - m - B)}H${n2(w - m - B)}V${n2(t0 + B)}z" clip-rule="evenodd"/></clipPath><g clip-path="url(#mi-bd)">` + q(L, Yt, rw, 0) + q(L, Yb, rw, 0) + q(L, Yt, rh, 90) + q(w - L, Yt, rh, 90) + '</g>';
  s += `<g fill="none" stroke="${INK}"><rect x="${m}" y="${t0}" width="${n2(w - 2 * m)}" height="${n2(h - m - t0)}" stroke-width=".9"/><rect x="${n2(m + B)}" y="${n2(t0 + B)}" width="${n2(w - 2 * m - 2 * B)}" height="${n2(h - m - t0 - 2 * B)}" stroke-width=".6"/></g>` + [[L, Yt], [w - L, Yt], [L, Yb], [w - L, Yb]].map(p => boss(p[0], p[1], 6.2)).join('');
  /* date, number, seal */
  const by = Y(gy) - 7.5, lx = X(gx) + 5, rx = X(gx + gw) - 5;
  s += `<text x="${n1(lx)}" y="${n1(by)}" font-family="'Pinyon Script',cursive" font-size="20" fill="${INK}" stroke="${INK}" stroke-width=".25">31. desember 2026</text>`;
  const D = 11.3, nx = rx - D * 6; s += `<g font-family="'Old Standard TT',Georgia,serif" font-weight="700" fill="${RED}"><text x="${n1(nx - 21)}" y="${n1(by)}" font-size="16" fill="${INK}">N<tspan dy="-4.5" font-size="10.5">o</tspan></text>` + [...no].map((c, i) => `<text transform="translate(${n2(nx + i * D)} ${n2(by + (R() - .5) * 1.5)}) rotate(${n2((R() - .5) * 3)})" font-size="19.5" opacity="${n2(.86 + R() * .14)}">${c}</text>`).join('') + '</g>';
  s += drySeal(cx + 3, by - 8, 19);
  /* stars where four squares meet */
  const cs = grid.children, a = cs[0], z = cs[6], gapx = z.offsetLeft - a.offsetWidth, gapy = z.offsetTop - a.offsetHeight; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const px = X(gx) + c * z.offsetLeft - gapx / 2, py = Y(gy) + r * z.offsetTop - gapy / 2, side = !r || !c || r > 4 || c > 4; if (side && (!c || c > 4 || r > 4)) continue; s += side ? `<circle cx="${n2(px)}" cy="${n2(py)}" r="1" fill="${INK}"/>` : `<path d="${S.star(px, py, 5.4, 1.3, 4)}${S.star(px, py, 2.9, 1.1, 4, 45)}" fill="${INK}"/>`; }
  /* foot of the ticket */
  const fy = Y(gy + gh), room = h - m - B - fy, tx = 'Gildir aðeins á gamlárskvöld';
  if (room > 34) { const yy = fy + room / 2 + 1, e = { x: cx, y: yy, sx: (gw / 2 - 6) / 100, sy: (room / 2 - 5) / 100, k: 8 }; s += line(lathe({ ...e, a: 93, b: 7, p: 67, q: 13 }), .4, .7) + `<text x="${n1(cx)}" y="${n1(yy + 7)}" text-anchor="middle" font-family="'Pinyon Script',cursive" font-size="${n1(Math.min(25, room * .5))}" fill="${INK}" stroke="${INK}" stroke-width=".25">${tx}</text>`; }
  else if (room > 9) s += `<text x="${n1(cx)}" y="${n1(fy + room / 2 + 3.3)}" text-anchor="middle" font-family="Gupter,serif" font-size="10" letter-spacing=".5" fill="${INK}">${tx}</text>`;
  s += '</g>';
  st.tk.style.cssText = `display:none;left:${x0}px;top:${top}px;width:${w}px;height:${h}px;--ed:path("${edge}")`; st.tk.innerHTML = `<i class="mi-s"></i><i class="mi-u"></i><i class="mi-p"></i><svg width="${w}" height="${h}">${s}</svg>`;
}
function draw(st) {
  const g = st.grid, c = g.children[0]; if (!c || !c.offsetWidth) return; const key = [st.b.clientWidth, st.b.clientHeight, c.offsetWidth, c.offsetHeight, st.f].join(); if (key === st.key) return; st.key = key;
  squares(st.b, c.offsetWidth, c.offsetHeight); if (st.main) { ticket(st); sync(st, 1); }
}
const gone = st => { st.ro.disconnect(); st.mo?.disconnect(); st.tk?.remove(); st.ly?.remove(); st.cd?.remove(); clearTimeout(st.h); delete st.b.dataset.mih; boards.delete(st.b); if (own === st) own = null; };
const div = (c, p) => { const e = document.createElement('div'); e.className = c; e.style.display = 'none'; p.append(e); return e; };
function adopt(host, seed) {
  const b = host.parentNode; if (!b || boards.has(b)) return; for (const s of [...boards.values()]) if (!s.b.isConnected) gone(s);
  const app = b.closest('#app'), st = { b, grid: host, app, main: !!app, seed, chads: new Map(), f: 0 }; boards.set(b, st);
  st.ro = new ResizeObserver(() => { if (b.closest('[data-t]')?.dataset.t !== 'midi') return gone(st); draw(st); }); st.ro.observe(b); st.ro.observe(host);
  if (st.main) { own = st; st.tk = div('mi-tk', b); st.ly = div('mi-ly', app); st.cd = div('mi-cd', b); st.mo = new MutationObserver(() => sync(st)); st.mo.observe(host, { subtree: true, attributes: true, attributeFilter: ['class'] });
    document.fonts?.load(`40px "Abril Fatface"`).then(() => { if (boards.get(b) === st) { st.f = 1; draw(st); } }, () => {}); }
}

/* ---------- where things are ---------- */
const place = (e, app) => { let x = 0, y = 0; for (let n = e; n && n !== app; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y }; };
const pose = r => ({ x: .8 + (r(1) - .5) * .07, y: .865 + (r(2) - .5) * .05, k: r(3) * SH.length | 0, a: Math.round((r(0) - .5) * 38), v: r(4) * 3 | 0 });
const spot = (st, i) => { const c = st.grid.children[i], h = c?.querySelector('.ho')?.dataset.p; if (!h) return null; const [x, y, k, a] = h.split(',').map(Number), p = place(c, st.app), w = c.offsetWidth; return { x: p.x + x * w, y: p.y + y * c.offsetHeight, k, a, z: w * .5 }; };
const put = (x, y, z, a = 0) => `translate(${n1(x - z / 2)}px,${n1(y - z / 2)}px) rotate(${n1(a)}deg)`;

/* ---------- chads: every punched piece really falls, and lies there until it is needed again ---------- */
/* light paper in air: thrown up, reaches its falling speed at once, slides from side to side as it tumbles */
function flutter(A, B, z, a0, a1, R, up = 250) {
  let y = A.y, v = -up, t = 0; const ys = [y], vt = 300 + R() * 90, f = .95 + R() * .5, ph = R() * TAU, amp = 13 + R() * 14, turns = 1 + (R() * 2 | 0), sgn = R() < .5 ? -1 : 1;
  while ((y < B.y || v < 0) && t < 6) { for (let i = 0; i < 4; i++) { v += 1500 * (1 - Math.max(v, 0) / vt) / 120; y += v / 120; t += 1 / 120; } ys.push(Math.min(y, B.y)); }
  const n = ys.length - 1, T = t, fr = ys.map((Y, i) => { const p = i / n, e = Math.sin(Math.PI * p) ** .6, s = Math.sin(TAU * f * p * T + ph), c = Math.cos(TAU * f * p * T + ph); return { transform: `translate(${n1(A.x + (B.x - A.x) * (p * p * (3 - 2 * p)) + amp * s * e - z / 2)}px,${n1(Y - z / 2 - Math.abs(c) * 5 * e)}px) perspective(240px) rotateZ(${n1(a0 + (a1 - a0) * p + s * 22 * e)}deg) rotateX(${n1(sgn * 360 * turns * p + c * 24 * e)}deg) rotateY(${n1(s * 46 * e)}deg) scale(${n2(1 + .3 * e)})` }; });
  return { fr, ms: T * 1000 };
}
const rest = (st, i) => { const R = rng(i * 91 + 5), W = st.app.clientWidth, H = st.app.clientHeight; return { x: 10 + (i * .618 + .13) % 1 * (W - 20), y: H - 3 - R() * 9, a: R() * 360 }; };
function bit(st, i, s) { const e = document.createElement('div'); e.className = 'mi-ch'; e.style.width = e.style.height = n1(s.z) + 'px'; e.innerHTML = chad(SH[s.k], i); st.ly.append(e); const o = { e, s, r: rest(st, i) }; e.style.transform = put(o.r.x, o.r.y, s.z, o.r.a); st.chads.set(i, o); return o; }
const drop = (st, i) => { st.chads.get(i)?.e.remove(); st.chads.delete(i); };
const LINES = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) for (const [a, b] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const R = r + a * 3, C = c + b * 3; if (R < 5 && C >= 0 && C < 5) LINES.push([0, 1, 2, 3].map(i => (r + a * i) * 5 + c + b * i)); }
/* keep chads and cord true to the card, whatever changed it */
function sync(st, moved) {
  if (boards.get(st.b) !== st) return; const cs = [...st.grid.children], on = i => cs[i]?.classList.contains('x');
  cs.forEach((c, i) => { const h = st.chads.get(i); if (on(i)) { if (h && moved && !h.e.getAnimations().length) drop(st, i); if (!st.chads.has(i)) { const s = spot(st, i); s && s.z && bit(st, i, s); } } else if (h && !h.busy) drop(st, i); });
  if ('mih' in st.b.dataset) return; const l = LINES.find(l => l.every(on)), k = l ? l.join() : ''; if (k === st.win && !moved) return; st.win = k;
  if (l) cord(st, l); else if (st.cd.firstChild) { const o = st.cd.firstChild; o.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(10px)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' }).finished.then(() => o.remove(), () => {}); }
}

/* ---------- silk cord through the holes, sealed in wax ---------- */
function wax(r, no) { const R = rng(no), p = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, q = r * (.93 + R() * .16); p.push([Math.cos(a) * q, Math.sin(a) * q]); } const d = curve(p), i = r * .72; return `<path d="${d}" fill="#2a1406" opacity=".42" transform="translate(1.3 2.2)"/><path d="${d}" fill="#8f2413"/><path d="${d}" fill="#b73621" transform="translate(-.5 -.6) scale(.95)"/><circle r="${n2(i)}" fill="#a42d1a"/><path d="M${n2(-i * .71)} ${n2(i * .71)}A${n2(i)} ${n2(i)} 0 0 1 ${n2(i * .71)} ${n2(-i * .71)}" fill="none" stroke="#6e180b" stroke-width="1"/><path d="M${n2(-i * .71)} ${n2(i * .71)}A${n2(i)} ${n2(i)} 0 0 0 ${n2(i * .71)} ${n2(-i * .71)}" fill="none" stroke="#dd6a50" stroke-width=".8"/><path d="${S.star(.5, .7, i * .74, i * .31, 5)}" fill="#6e180b"/><path d="${S.star(-.2, -.2, i * .74, i * .31, 5)}" fill="#c4452d"/>`; }
function cord(st, l) {
  const o = place(st.b, st.app), P = l.map(i => { const s = spot(st, i); return s && { x: s.x - o.x, y: s.y - o.y }; }); if (P.some(p => !p)) return; const c = st.grid.children[0], w = c.offsetWidth, h = c.offsetHeight, dc = (l[1] % 5) - (l[0] % 5), dr = (l[1] / 5 | 0) - (l[0] / 5 | 0);
  let s = ''; for (let j = 0; j < 3; j++) { const a = P[j], b = P[j + 1], q = !dr ? [a.x + w * .3, a.y + 11, b.x - w * .3, b.y + 11] : !dc ? [a.x + w * .27, a.y + h * .25, b.x + w * .27, b.y - h * .28] : dc > 0 ? [b.x + w * .2, b.y - h * 1.04, b.x + w * .42, b.y - h * .5] : [b.x + w * .55, b.y - h, b.x + w * .27, b.y - h * .5], d = `M${n1(a.x)} ${n1(a.y)}C${q.map(n1).join(' ')} ${n1(b.x)} ${n1(b.y)}`;
    s += `<g fill="none"><path class="th" d="${d}" stroke="#231705" stroke-opacity=".34" stroke-width="3" transform="translate(1 2.2)"/><path class="th" d="${d}" stroke="#7c1d0f" stroke-width="3.3"/><path class="th" d="${d}" stroke="#c63b24" stroke-width="2.3"/><path class="tw" d="${d}" stroke="#f0977c" stroke-width="1.5" stroke-dasharray="1.1 2" opacity=".75"/></g>`; }
  s += P.slice(0, 3).map(p => `<circle cx="${n1(p.x)}" cy="${n1(p.y)}" r="2.6" fill="#140d08" opacity=".6"/>`).join(''); const e = P[3], tail = (a, b) => `<path d="M${n1(e.x + 2)} ${n1(e.y + 8)}q${a}" fill="none" stroke="#7c1d0f" stroke-width="3.2"/><path d="M${n1(e.x + 2)} ${n1(e.y + 8)}q${a}" fill="none" stroke="#c63b24" stroke-width="2.2"/>`;
  st.cd.innerHTML = `<svg width="100%" height="100%" overflow="visible">${s}<g class="ta">${tail('-5 9-3 17')}${tail('5 7 7 15')}</g><g transform="translate(${n1(e.x + 2)} ${n1(e.y + 3)})"><g class="wx">${wax(15, st.seed)}</g></g></svg>`;
}

/* ---------- the conductor's punch, seen from above, nose at 0,0 ---------- */
const TOOL = `<svg class="sh" viewBox="-40 -30 80 260"><path d="M-13-6Q-13-19 0-19T13-6L15 60 17 104 30 226H12L2 130-3 130-14 226H-32L-18 104-15 60z" fill="#000"/></svg><svg class="to" viewBox="-40 -30 80 260"><defs><linearGradient id="mi-m1"><stop stop-color="#5f6163"/><stop offset=".16" stop-color="#a4a5a3"/><stop offset=".5" stop-color="#8c8d8c"/><stop offset=".86" stop-color="#77797a"/><stop offset="1" stop-color="#4a4c4e"/></linearGradient></defs><path d="M2 112L12 226H31L17 100zM-2 112L-14 226H-33L-18 100z" fill="#5d5f61" stroke="#37393b" stroke-width=".8"/><path d="M-13-6Q-13-19 0-19T13-6L15 60 18 104Q17 124 0 124T-18 104L-15 60z" fill="url(#mi-m1)" stroke="#37393b" stroke-width=".8"/><path d="M-9.5 18H9.5M-10 21H10M-10 24H10" stroke="#4d4f51" stroke-width=".9"/><circle r="9" fill="#6b6d6e" stroke="#46484a" stroke-width=".8"/><circle r="5.5" fill="#8f908f"/><circle cy="98" r="8" fill="#77797a" stroke="#3b3d3f" stroke-width=".8"/><path d="M-5 95L5 101" stroke="#3b3d3f" stroke-width="1.6"/></svg>`;
const HIT = 125;
const click = (sfx, at = 0) => { sfx.noise({ t: .022, vol: .3, f: 3400, q: 1.4, type: 'bandpass', at }); sfx.tone({ f: 2350, to: 1700, t: .035, vol: .035, type: 'square', at }); sfx.noise({ t: .05, vol: .3, f: 420, at }); sfx.noise({ t: .02, vol: .17, f: 5200, q: 1.2, type: 'bandpass', at: at + .075 }); sfx.tone({ f: 3100, to: 2500, t: .05, vol: .018, type: 'triangle', at: at + .075 }); };
const flap = (sfx, at) => { for (let i = 0; i < 4; i++) sfx.noise({ t: .06, vol: .035 - i * .006, f: 2600 + i * 300, q: .9, type: 'bandpass', at: at + i * .07 }); };

function stamp(b, { i, r, mk, fx, spring, sfx, calm }) {
  const st = own, p = pose(r), [ti, , ho] = mk.children; if (!st || !ho) return;
  if (!st.win) { st.b.dataset.mih = ''; clearTimeout(st.h); st.h = setTimeout(() => { delete st.b.dataset.mih; sync(st); }, 1000); }
  drop(st, i); const s = spot(st, i), o = bit(st, i, s); click(sfx, calm ? 0 : HIT / 1000); if (calm) return;
  st.tool?.remove(); const t = st.tool = document.createElement('div'); t.className = 'mi-pu'; t.innerHTML = TOOL; t.style.cssText = `left:${n1(s.x)}px;top:${n1(s.y)}px`; st.ly.append(t); st.ly.append(o.e);
  const A = -34 + p.a * .15, at = (d, k) => `rotate(${A}deg) translateY(${d}px) scale(${k})`, T = 430, K = [0, 66, HIT, 178, 226, T].map(v => v / T), E = ['cubic-bezier(.1,.7,.3,1)', 'cubic-bezier(.6,0,.9,.4)', 'linear', 'cubic-bezier(.2,.8,.3,1)', 'cubic-bezier(.5,0,.9,.5)', 'linear'];
  t.children[1].animate([[90, 1.12, 0], [0, 1.1, 1], [0, 1, 1], [0, 1, 1], [3, 1.09, 1], [150, 1.13, 0]].map(([d, k, op], j) => ({ transform: at(d, k), opacity: op, offset: K[j], easing: E[j] })), { duration: T, fill: 'both' });
  t.children[0].animate([[90, 16, 0], [0, 13, .3], [0, 3, .45], [0, 3, .45], [3, 12, .3], [150, 16, 0]].map(([d, k, op], j) => ({ transform: `translate(${k * .6}px,${k}px) ` + at(d, 1), opacity: op, offset: K[j], easing: E[j] })), { duration: T, fill: 'both' }).finished.then(() => t.remove(), () => {});
  /* contact: sheet jumps, red cancelling ink runs out from the hole */
  spring(b, [{ transform: 'translateY(1.5px) scale(.96)' }, { transform: 'none' }], { stiffness: 480, damping: 15, delay: HIT });
  const c = `at ${p.x * 100}% ${p.y * 100}%`; spring(ti, [{ clipPath: `circle(0% ${c})` }, { clipPath: `circle(125% ${c})` }], { stiffness: 150, damping: 24, delay: HIT + 10 });
  ho.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: HIT, fill: 'backwards' }); const base = ho.style.transform; spring(ho, [{ transform: base + ' scale(1.16)' }, { transform: base }], { stiffness: 420, damping: 13, delay: HIT + 40 });
  setTimeout(() => fx.shake(st.b, 2.2), HIT);
  /* and the cut-out piece jumps free */
  const f = flutter(s, o.r, s.z, s.a, o.r.a, Math.random, 270); o.e.animate(f.fr, { duration: f.ms, delay: HIT + 45, fill: 'backwards' }); o.e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: HIT + 45, fill: 'backwards' }); flap(sfx, .22);
}
function unmark(b, { i, mk, sfx, spring, calm }) {
  const st = own, [ti, fo, ho] = mk.children, s = st && spot(st, i); if (!s || calm) { st && drop(st, i); return Promise.resolve(); }
  const o = st.chads.get(i) || bit(st, i, s); o.busy = 1; const m = new DOMMatrix(getComputedStyle(o.e).transform), A = { x: m.m41 / (m.m44 || 1) + s.z / 2, y: m.m42 / (m.m44 || 1) + s.z / 2 }, fr = [], N = 16, T = 270; if (Math.hypot(A.x - o.r.x, A.y - o.r.y) < s.z) { A.x = o.r.x; A.y = o.r.y; } o.e.getAnimations().forEach(a => a.cancel()); st.ly.append(o.e);
  for (let k = 0; k <= N; k++) { const q = k / N, e = 1 - (1 - q) ** 2.2, w = Math.sin(Math.PI * q); fr.push({ transform: `translate(${n1(A.x + (s.x - A.x) * e + 24 * w * (A.x < s.x ? -1 : 1) - s.z / 2)}px,${n1(A.y + (s.y - A.y) * e - 16 * w - s.z / 2)}px) perspective(240px) rotateZ(${n1(o.r.a + (s.a - o.r.a) * e)}deg) rotateX(${n1(360 * (1 - e))}deg) scale(${n2(1 + .35 * w)})` }); }
  flap(sfx, 0); sfx.noise({ t: .05, vol: .16, f: 700, at: T / 1000 }); sfx.noise({ t: .02, vol: .08, f: 3600, type: 'bandpass', at: T / 1000 });
  const c = `at ${n1((s.x - place(b, st.app).x) / b.offsetWidth * 100)}% ${n1((s.y - place(b, st.app).y) / b.offsetHeight * 100)}%`; for (const e of [ti, fo]) e.animate([{ clipPath: `circle(125% ${c})` }, { clipPath: `circle(0% ${c})` }], { duration: T - 10, easing: 'cubic-bezier(.4,0,.5,1)', fill: 'forwards' });
  const fly = o.e.animate(fr, { duration: T, fill: 'forwards' });
  return fly.finished.then(() => { spring(b, [{ transform: 'scale(.97)' }, { transform: 'none' }], { stiffness: 520, damping: 16 }); const x = { duration: 120, easing: 'ease-in', fill: 'forwards' }; return Promise.all([ho.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 40, fill: 'forwards' }).finished, o.e.animate([{ opacity: 1 }, { opacity: 0 }], x).finished]); }).catch(() => {}).then(() => { if (st.chads.get(i) === o) drop(st, i); else o.e.remove(); });
}
/* four in a row: gold is pressed on square by square while the cord is drawn through, then the wax */
function lineUp(cells, { fx, spring, sfx, calm }) {
  const st = own; if (!st) return; clearTimeout(st.h); delete st.b.dataset.mih; st.win = null; sync(st); if (calm || !st.cd.firstChild) return; const G = 150;
  cells.forEach((c, j) => { const fo = c.querySelector('.fo'); if (!fo) return; const d = 40 + j * G; spring(fo, [{ opacity: 0, transform: 'scale(1.3)' }, { opacity: 1, transform: 'none' }], { stiffness: 520, damping: 30, delay: d }); spring(c, [{ transform: 'scale(1)' }, { transform: 'scale(.9)', offset: .25 }, { transform: 'none' }], { stiffness: 300, damping: 15, delay: d + 40 }); fo.animate([{ backgroundPosition: '0 0,130% 0' }, { backgroundPosition: '0 0,-60% 0' }], { duration: 620, delay: d + 120, easing: 'cubic-bezier(.3,.2,.3,1)' }); sfx.noise({ t: .09, vol: .3, f: 260, at: (d + 60) / 1000 }); sfx.tone({ f: [784, 988, 1175, 1568][j], t: .5, vol: .05, type: 'sine', at: (d + 90) / 1000 }); setTimeout(() => fx.shake(st.b, 1.5), d + 70); });
  [...st.cd.querySelectorAll('g[fill=none]')].forEach((g, j) => { const d = 60 + (j + .55) * G; g.querySelectorAll('.th').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L + ' ' + L; spring(p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { stiffness: 420, damping: 38, delay: d }).finished.then(() => { p.style.strokeDasharray = ''; }, () => {}); }); g.querySelector('.tw').animate([{ opacity: 0 }, { opacity: .75 }], { duration: 90, delay: d + 130, fill: 'backwards' }); });
  const D = 60 + 4.1 * G, w = st.cd.querySelector('.wx'), t = st.cd.querySelector('.ta'); w.style.transformOrigin = '0 0'; spring(w, [{ transform: 'translate(0,-46px) scale(2.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 460, damping: 27, delay: D }); t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 60, delay: D + 60, fill: 'backwards' });
  setTimeout(() => { fx.shake(st.b, 5); sfx.noise({ t: .16, vol: .42, f: 210 }); sfx.tone({ f: 118, to: 62, t: .17, vol: .2 }); sfx.tone({ f: 2093, t: .7, vol: .03, at: .03 }); }, D + 70);
}

/* ---------- BINGÓ: the prize certificate is engraved while you watch ---------- */
let pt = [];
function party({ fx, spring, sfx, root, decor, calm }) {
  pt.forEach(clearTimeout); pt = []; const z = decor.querySelector('.mi-pz'), T = root.querySelector('#pt'); if (!z) return; T.firstElementChild?.remove(); const txt = T.textContent, later = (f, ms) => pt.push(setTimeout(() => z.isConnected && root.open && f(), calm ? 0 : ms));
  const w = z.clientWidth, h = z.clientHeight, zr = z.getBoundingClientRect(), tr = T.getBoundingClientRect(), cy = tr.top - zr.top + tr.height / 2, cx = w / 2, me = root.querySelector('#pb')?.textContent.startsWith('Halda'), no = me && own ? own.no : String(100000 + (rng([...root.querySelector('#pw').textContent].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7))() * 899999 | 0)), edge = outline(w, h);
  const D = (d, sw, o, c, at, ms) => `<path class="dr" data-a="${at}" data-m="${ms}" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" opacity="${o}"/>`, rx = w * .47, pl = root.querySelector('#pl').getBoundingClientRect(), ry = Math.min(rx * .8, cy - 34, 170, pl.height ? pl.top - zr.top - cy + 6 : 170), f = { x: cx, y: cy, sx: rx / 100, sy: ry / 100, k: 9 };
  let s = D(lathe({ ...f, a: 82, b: 16, p: 73, q: 14 }), .6, .75, INK, 0, 1500) + D(lathe({ ...f, a: 68, b: 21, p: 61, q: 13 }), .5, .6, INK, 140, 1500) + D(lathe({ ...f, a: 50, b: 20, p: 47, q: 11 }), .5, .5, RED, 280, 1300) + D(lathe({ ...f, a: 28, b: 24, p: 31, q: 9 }), .5, .5, INK, 420, 1100);
  const m = 5, B = 13, L = m + B / 2, t0 = 8, Yt = t0 + B / 2; const side = (x, y, len, rot, at) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${rot})">${braid(len, 4.8, 18).map((d, i) => D(d, i < 4 ? .7 : .5, 1, INK, at + i * 40, 900)).join('')}</g>`;
  s += side(L, Yt, w - 2 * L, 0, 0) + side(w - L, Yt, h - Yt - L, 90, 200) + side(L, h - L, w - 2 * L, 0, 400) + side(L, Yt, h - Yt - L, 90, 200) + D(`M${m} ${t0}H${w - m}V${h - m}H${m}z`, 1.1, 1, INK, 0, 1100) + D(`M${m + B} ${t0 + B}V${h - m - B}H${w - m - B}V${t0 + B}z`, .7, 1, INK, 100, 1100) + [[L, Yt], [w - L, Yt], [L, h - L], [w - L, h - L]].map(p => `<g class="bo">${boss(p[0], p[1], 10.5)}</g>`).join('');
  const pb = root.querySelector('#pb').getBoundingClientRect().bottom - zr.top, room = h - m - B - pb; if (room > 74) { const y = pb + room / 2 + 6; s += `<g class="ft"><text x="${n1(w * .12)}" y="${n1(y + 7)}" font-family="'Pinyon Script',cursive" font-size="${n1(Math.min(27, w * .07))}" fill="${INK}">31. desember 2026</text>` + line(`M${n1(w * .11)} ${n1(y + 16)}H${n1(w * .6)}`, .7) + '</g>' + drySeal(w * .78, y, Math.min(34, room / 2 - 10)); }
  z.style.setProperty('--ed', `path("${edge}")`); z.innerHTML = `<i class="mi-s"></i><i class="mi-u"></i><i class="mi-p"></i><svg width="${w}" height="${h}">${s}</svg><div class="mi-no"><b>N<sup>o</sup></b>${[...no].map(c => `<span><i>${'0123456789012345678901234567890123456789'.split('').map(q => `<u>${q}</u>`).join('')}</i></span>`).join('')}</div><svg class="mi-ws" viewBox="-20 -20 40 40"><g>${wax(16, 7)}</g></svg>`;
  { const c = getComputedStyle(T), fs = parseFloat(c.fontSize), lh = T.clientHeight, x = document.createElement('canvas').getContext('2d'); x.font = `400 ${fs}px ${FACE}`; const M = x.measureText(txt), y = n1((lh - M.fontBoundingBoxAscent - M.fontBoundingBoxDescent) / 2 + M.fontBoundingBoxAscent), g = (k, at) => `<text x="${n1(T.clientWidth / 2 + k)}" y="${n1(+y + k)}" ${at}>${txt}</text>`; let r = ''; for (let i = 0, q = +y - fs; q < +y + 4; q += 2, i++) r += `<path d="M0 ${n1(q)}h${T.clientWidth}" stroke-width="${n2(.55 + 1 * clamp((q - y + fs * .72) / (fs * .72)))}"/>`;
    T.insertAdjacentHTML('beforeend', `<svg aria-hidden="true" width="${T.clientWidth}" height="${lh}" text-anchor="middle" font-family='${FACE}' font-size="${fs}"><defs><clipPath id="mi-bc">${g(0, '')}</clipPath></defs>${g(1, `stroke="${PAPER}" stroke-width="13" stroke-linejoin="round" fill="${PAPER}"`)}${[5, 4, 3, 2].map(k => g(k, `fill="${INK}"`)).join('')}${g(0, `fill="${PAPER}" stroke="${PAPER}" stroke-width="3"`)}<g clip-path="url(#mi-bc)" stroke="${INK}">${r}</g>${g(0, `fill="none" stroke="${INK}" stroke-width="1.2"`)}</svg>`); }
  const di = [...z.querySelectorAll('.mi-no span i')]; di.forEach((e, j) => { const y = -(30 + +no[j]) * 1.15; e.style.transform = `translateY(${y}em)`; spring(e, [{ transform: `translateY(${-(+no[5 - j]) * 1.15}em)` }, { transform: `translateY(${y}em)` }], { stiffness: 26 - j * 2.4, damping: 8.4, delay: 250 }); if (!calm) for (let q = 0; q < 6; q++) sfx.noise({ t: .015, vol: .05, f: 3000, type: 'bandpass', at: .3 + j * .11 + q * .09 }); });
  if (calm) return;
  spring(z, [{ transform: `translateY(${h * .5}px) rotate(7deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 210, damping: 23 });
  z.querySelectorAll('.dr').forEach(p => { p.style.strokeDasharray = '1 1'; p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: +p.dataset.m, delay: 180 + +p.dataset.a, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'backwards' }).finished.then(() => { p.style.strokeDasharray = ''; p.removeAttribute('pathLength'); }, () => {}); });
  z.querySelectorAll('.bo').forEach((e, i) => { e.style.transformBox = 'fill-box'; e.style.transformOrigin = 'center'; spring(e, [{ transform: 'scale(0) rotate(-180deg)' }, { transform: 'none' }], { stiffness: 200, damping: 16, delay: 420 + i * 130 }); });
  spring(T, [{ transform: 'scale(1.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 340, damping: 24, delay: 620 }); [root.querySelector('#pw'), ...root.querySelectorAll('#pl li'), root.querySelector('#pb')].forEach((e, i) => e && spring(e, [{ transform: 'translateY(16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 280, damping: 24, delay: 950 + i * 80 }));
  const ws = z.querySelector('.mi-ws'); spring(ws, [{ transform: 'translateY(-70px) scale(2.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 420, damping: 26, delay: 1750 });
  later(() => { fx.shake(z, 3); sfx.noise({ t: .1, vol: .3, f: 300 }); }, 690); later(() => { fx.shake(z, 8); sfx.noise({ t: .2, vol: .5, f: 200 }); sfx.tone({ f: 110, to: 55, t: .2, vol: .22 }); }, 1830);
  /* chads come down like snow */
  for (let i = 0; i < 38; i++) { const e = document.createElement('div'), k = 17 + Math.random() * 15, x = Math.random() * w; e.className = 'mi-ch'; e.style.width = e.style.height = k + 'px'; e.style.opacity = 0; e.innerHTML = chad(SH[i % 6], i, [RED, '#f3ebd6', INK, '#c69c43', 0][i % 5]); decor.append(e); const g = flutter({ x, y: -30 }, { x: x + (Math.random() - .5) * 120, y: innerHeight + 30 }, k, Math.random() * 360, Math.random() * 720, Math.random, 0); e.animate(g.fr.map(q => ({ ...q, opacity: 1 })), { duration: g.ms * (1.1 + Math.random() * .5), delay: 700 + Math.random() * 2600 }).finished.then(() => e.remove(), () => {}); }
}

/* ---------- what lies on the table before anyone has punched anything ---------- */
const lying = [['50% - 74px', '17px', 0, 0, 20], ['50% + 84px', '31px', 3, 1, -30], ['50% + 44px', '38px', 4, 2, 12], ['50% - 46px', '35px', 5, 1, 70], ['50% + 58px', '13px', 1, 0, -14]].map(([x, y, k, c, a]) => `<div class="mi-ch" style="width:27px;height:27px;left:calc(${x} - 13px);top:calc(${y} - 13px + env(safe-area-inset-top));transform:rotate(${a}deg)">${chad(SH[k], c)}</div>`).join('');

const thumb = () => { const all = TT.join(''); let c = ''; const on = { 1: 0, 6: 2, 12: 1, 13: 5, 18: 4, 20: 3 }; for (let i = 0; i < 25; i++) { const x = 18 + i % 5 * 17.8, y = 51 + (i / 5 | 0) * 17.4, q = notch(16.4, 16, 2.6, .3); c += `<g transform="translate(${n1(x)} ${n1(y)})"><path d="${q}" fill="${i in on ? '#e08b72' : '#ece2c8'}" stroke="${i in on ? '#a92a16' : INK}" stroke-width=".5"/>${i in on ? `<path d="${swell(16.4, 16, 0, .3, .55)}" fill="${RED}" opacity=".5" clip-path="url(#mi-tc)"/><path d="${SH[on[i]]}" transform="translate(11 11) scale(.4)" fill="${BED}" stroke="#fff6e0" stroke-width="1.5"/>` : `<path d="M4 7h8.5M5.5 9.5h5.5" stroke="${INK}" stroke-width="1" opacity=".75"/>`}</g>`; }
  return `<svg viewBox="0 0 124 158"><defs><clipPath id="mi-tc"><path d="${notch(16.4, 16, 2.6, .3)}"/></clipPath></defs><rect width="124" height="158" fill="${BED}"/><path d="${outline(106, 142)}" transform="translate(10 11)" fill="#000" opacity=".4"/><path d="${outline(106, 142)}" transform="translate(9 9)" fill="${PAPER}"/><rect x="12.5" y="15.5" width="99" height="132" fill="none" stroke="${INK}" stroke-width=".7"/><rect x="14.5" y="17.5" width="95" height="128" fill="none" stroke="${INK}" stroke-width=".35"/>${line(lathe({ x: 62, y: 33, a: 78, b: 20, p: 41, q: 9, k: 8, sx: .44, sy: .14 }), .3, .7)}<path d="${all}" transform="translate(19 40.5) scale(.256)" fill="${INK}" stroke="${PAPER}" stroke-width="5" paint-order="stroke"/>${c}</svg>`; };

const M4 = (r) => { const f = [['0 0', '0 0'], ['100% 0', '100% 0'], ['0 100%', '0 100%'], ['100% 100%', '100% 100%']].map(([a, b]) => `radial-gradient(circle at ${a},#0000 ${r}px,#000 ${r + .6}px) ${b}/51% 51% no-repeat`).join(','); return `-webkit-mask:${f};mask:${f}`; };

const css = `
${Q}{--bg:${BED};--ink:#eee3c8;--accent:#bf3019;--accent-ink:#fff8e8;--btn:${PAPER};--btn-ink:${INK};--alt:transparent;--alt-ink:#eee3c8;--sheet:#e6dbc0;--sheet-ink:${INK};--sheet-dim:#4b5a66;--field:#f3ebd6;--field-ink:${INK};--line:rgba(21,48,75,.24);--fd:'Abril Fatface',Georgia,serif;--ft:Gupter,Georgia,serif;--r:2px;--pad:13px;--gap:4px;--party:${BED};--party-ink:${INK};${SH.map((d, i) => `--mi-h${i}:${hole(d)}`).join(';')}}
${Q} .mi-tk,${Q} .mi-ly,${Q} .mi-cd{display:block!important;position:absolute;pointer-events:none}
${Q} .mi-tk{z-index:-1}${Q} .mi-ly{inset:0;z-index:2;overflow:visible}${Q} .mi-cd{inset:0;z-index:3}${Q} .mi-cd svg{position:absolute;inset:0}
${Q} .mi-tk>*,${Q} .mi-pz>*{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
${Q} .mi-s{inset:6px 2px 2px!important;width:auto!important;height:auto!important;box-shadow:0 1px 2px rgba(0,0,0,.6),0 5px 9px rgba(0,0,0,.42),0 18px 30px 2px rgba(0,0,0,.5)}
${Q} .mi-u{clip-path:var(--ed);background:#a99a72;transform:translate(.4px,1.4px)}
${Q} .mi-p{clip-path:var(--ed);background:linear-gradient(90deg,rgba(255,252,238,.6),transparent 1.2px calc(100% - 1.2px),rgba(94,74,34,.4)),linear-gradient(transparent calc(100% - 1.2px),rgba(94,74,34,.45)),radial-gradient(120% 90% at 46% 42%,transparent 55%,rgba(142,104,46,.24)),linear-gradient(100deg,rgba(150,112,52,.1),transparent 14% 88%,rgba(150,112,52,.13)),var(--mi-paper) 0 0/220px}
${Q} .mi-ch{position:absolute;left:0;top:0;pointer-events:none}${Q} .mi-ch svg{display:block;width:100%;height:100%;overflow:visible}
${Q} .mi-pu{position:absolute;width:0;height:0}${Q} .mi-pu svg{position:absolute;left:-40px;top:-30px;width:80px;height:260px;transform-origin:40px 30px;overflow:visible}
${Q} .logo{font-size:0;line-height:0;z-index:3;margin:17px 0 0;padding:0 11px}${Q} .logo svg{display:block;width:100%;height:auto;overflow:visible}
${Q} #app .logo{visibility:visible}${Q} .board{padding:29px 3px 25px}
${Q} .c{color:${INK}}${Q} .c .bg{background:var(--mi-f) 0 0/100% 100%}${Q} .c.e .bg{background:var(--mi-e) 0 0/100% 100%,var(--mi-f) 0 0/100% 100%}
${Q} .c .txt{bottom:7%;line-height:1.04;font-weight:700}${Q} .c.h .txt{top:9%}${Q} .c.x .txt{top:0;bottom:17%}${Q} .c.x .hint{visibility:hidden}${Q} .c .hint{font-weight:700;font-size:max(9.5px,calc(var(--cw,70px)*.135));opacity:1;top:8%;letter-spacing:.02em}${Q} .c.e .hint{opacity:1;top:0;letter-spacing:0;font-size:max(10.5px,calc(var(--cw,70px)*.165))}
${Q} .c .mk{z-index:0}${Q} .mk i{position:absolute;inset:0;background-size:100% 100%}
${Q} .mk .fo{opacity:0}${Q} .c.w .fo{opacity:1}${Q} [data-mih] .c.w .fo{opacity:0}
${Q} .mk .fo{background:var(--mi-g) 0 0/100% 100%}
${Q} .mk .ho{inset:auto;width:calc(var(--cw)*.5);height:calc(var(--cw)*.5);background-size:100% 100%}
${Q} .c.sel .bg{outline:0;filter:none}${Q} .c.sel .bg::after{content:'';position:absolute;inset:-2px;border:2.5px solid var(--accent);border-radius:3px}
${Q} .pill{background:none;padding:0 6px;font-weight:700;font-size:18px;gap:8px}${Q} .pill svg{stroke-width:1.7}${Q} #tag{background:none;color:#eee3c8;border:1px solid rgba(238,227,200,.5);border-radius:0;font-weight:500;font-size:14px;padding:3px 10px;opacity:.85}
${Q} .btn{border-radius:0;${M4(6)};font-size:20px;letter-spacing:.01em;padding:8px 22px}${Q} .btn::after{content:'';position:absolute;inset:4px 8px;border:solid currentColor;border-width:.8px 0;opacity:.6;pointer-events:none}${Q} .btn::before{content:'';position:absolute;inset:8px 4px;border:solid currentColor;border-width:0 .8px;opacity:.6;pointer-events:none}
${Q} #acts .btn{background:${PAPER} var(--mi-paper) 0 0/220px;color:${INK}}${Q} #acts .btn.alt{background:none;color:#eee3c8}${Q} #acts .btn.hot{background:var(--accent);color:var(--accent-ink);font-size:22px}
${Q} #msg{font-size:17px;font-weight:500}${Q} #msg b{font-family:var(--fd);font-weight:400;font-size:1.2em}
${Q} .panel{border-radius:0;background:#e9dfc6 var(--mi-paper) 0 0/220px;box-shadow:0 1px 1px rgba(60,40,10,.5),0 8px 18px rgba(40,26,8,.34),0 26px 44px rgba(20,12,0,.3);padding:30px 26px 22px}${Q} .panel::before{content:'';position:absolute;inset:7px;border:1px solid ${INK};outline:.6px solid ${INK};outline-offset:-4px;pointer-events:none}
${Q} input:focus-visible{outline:1px solid ${INK};outline-offset:3px}${Q} .panel>*{position:relative}${Q} .panel label{font-size:29px}
${Q} input[type=text]{border:0;border-bottom:1.5px solid ${INK};background:repeating-linear-gradient(168deg,transparent 0 3px,rgba(21,48,75,.09) 3px 3.6px),var(--field);border-radius:0;font-weight:700;font-size:21px}
${Q} .sheet .in{background:var(--sheet) var(--mi-paper) 0 0/220px;border-radius:0;padding-top:14px;border-top:0}${Q} .sheet:not(.top) .in::after{background:var(--sheet)}${Q} .sheet .in::before{content:'';position:absolute;left:7px;right:7px;top:7px;height:4px;border:solid ${INK};border-width:1px 0 .5px}${Q} .sheet.top .in::before{top:auto;bottom:7px}
${Q} .grab{background:none;border-radius:0;position:relative;top:0}${Q} .grab::after{background:${INK};opacity:.5;height:3px;border-radius:0}
${Q} .item,${Q} #rows button{font-size:19px}${Q} #rows .v{font-size:16px}${Q} #rows .b .v{border-radius:0;font-weight:700}${Q} #wall button{font-size:17px}${Q} #wall button:nth-child(5n+1){font-size:23px}${Q} #who button{border-radius:0}${Q} .sc .th,${Q} #qr{border-radius:3px}${Q} #toast{border-radius:0;background:${PAPER} var(--mi-paper);color:${INK};font-family:var(--ft);font-size:18px}
${Q} #cg .board{padding:8px 0 10px}
${Q} #party .mi-pz{position:absolute;inset:calc(10px + env(safe-area-inset-top)) 10px calc(12px + env(safe-area-inset-bottom))}
${Q} #party .in{padding-left:34px;padding-right:34px;padding-top:40px}
${Q} #pt{position:relative;font-size:min(22vw,104px);color:transparent;width:100%}${Q} #pt svg{position:absolute;left:0;top:0;overflow:visible}
${Q} #pw{font-size:min(9.5vw,42px);padding:0 14px;background:radial-gradient(closest-side,${PAPER} 55%,transparent)}${Q} #pl{font-size:19px;font-weight:700;line-height:1.2}
${Q} #party .btn{background:var(--accent);color:var(--accent-ink)}
${Q} .mi-pz .mi-no{left:34px;top:32px;width:auto;height:auto;display:flex;align-items:baseline;font:700 27px/1.15 'Old Standard TT',Georgia,serif;color:${RED}}${Q} .mi-no b{color:${INK};margin-right:5px;font-size:.85em}${Q} .mi-no sup{font-size:.6em;line-height:0}${Q} .mi-no span{display:block;height:1.15em;width:.66em;overflow:hidden;text-align:center}${Q} .mi-no i{display:block;font-style:normal}${Q} .mi-no u{display:block;text-decoration:none;height:1.15em}
${Q} .mi-pz .mi-ws{left:auto;right:20px;top:20px;width:66px;height:66px;overflow:visible}
@media (max-height:560px){${Q} .logo{margin:12px 26px 0;padding:0}${Q} .board{padding-top:27px;padding-bottom:22px}${Q} #pt{font-size:19vw}${Q} #party .in{gap:10px}}
@media (min-height:760px){${Q} .logo{margin:24px 0 0}${Q} .board{padding-top:34px;padding-bottom:24px;align-items:flex-start}}
`;

prep();
{ const F = 'family=Abril+Fatface&family=Gupter:wght@500;700&family=Pinyon+Script&display=swap', l = document.getElementById('fonts'); if (l && !/Gupter/.test(l.href)) { const e = document.createElement('link'); e.rel = 'stylesheet'; e.href = 'https://fonts.googleapis.com/css2?' + F; document.head.append(e); } }
S.theme({
  id: 'midi', name: 'Happdrætti', bar: BED, fonts: 'family=Abril+Fatface&family=Gupter:wght@500;700&family=Old+Standard+TT:wght@700&family=Pinyon+Script',
  fit: { w: .89, h: .57 }, ratio: 1.24, css, thumb: thumb(), logo: title('mi-cl'), decor: lying, partyDecor: '<div class="mi-pz"></div>',
  cell(b, { i, r }) { if (!i) { const s = r(5) * 1e9 | 0, h = b.parentNode, st = boards.get(h.parentNode); if (st) { st.seed = s; st.key = ''; st.win = null; } else adopt(h, s); } },
  mark({ r }) { const p = pose(r); return `<i class="ti" style="background-image:var(--mi-t${p.v})"></i><i class="fo"></i><i class="ho" data-p="${n2(p.x)},${p.y.toFixed(3)},${p.k},${p.a}" style="left:${n1(p.x * 100)}%;top:${n1(p.y * 100)}%;background-image:var(--mi-h${p.k});transform:translate(-50%,-50%) rotate(${p.a}deg)"></i>`; },
  stamp, unmark, line: lineUp, party,
  leave() { pt.forEach(clearTimeout); pt = []; [...boards.values()].forEach(gone); }
});
})();
