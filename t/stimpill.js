/* Stimpill: a letterpress bingo card on wool cloth, marked with a real ink dauber. Every material here is computed, not drawn. */
(() => {
const ID = 'stimpill', Q = '[data-t=stimpill]', S = window.SKP;
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* tileable value noise: size of the tile, size of one lump */
function noise(size, lump, R) { const n = Math.max(1, size / lump | 0), g = Float32Array.from({ length: n * n }, R), k = n / size; return (x, y) => { x = x * k + n; y = y * k + n; const a = x | 0, b = y | 0; let u = x - a, v = y - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const x0 = a % n, x1 = (a + 1) % n, y0 = b % n * n, y1 = (b + 1) % n * n, p = g[x0 + y0], q = g[x0 + y1]; return (p + (g[x1 + y0] - p) * u) * (1 - v) + (q + (g[x1 + y1] - q) * u) * v; }; }
function pixels(s, f, after, type = 'image/png') { const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'), im = x.createImageData(s, s), d = im.data, o = [0, 0, 0, 255]; for (let j = 0, i = 0; j < s; j++) for (let k = 0; k < s; k++, i += 4) { o[3] = 255; f(k, j, o); d[i] = o[0]; d[i + 1] = o[1]; d[i + 2] = o[2]; d[i + 3] = o[3]; } x.putImageData(im, 0, 0); after?.(x); return c.toDataURL(type, .86); }

/* ---------- materials: paper, table cloth, worn printing ---------- */
let ready = 0;
function prep() {
  if (ready) return; ready = 1; const R = rng(77), s = 300;
  const wrap = (g, f) => { for (const dx of [0, -s, s]) for (const dy of [0, -s, s]) { g.save(); g.translate(dx, dy); f(); g.restore(); } };
  const hairs = (g, n, len, bend, wid, col) => { for (let i = 0; i < n; i++) { const x = R() * s, y = R() * s, t = R() * TAU, l = len * (.4 + R()), k = (R() - .5) * bend; g.strokeStyle = col(); g.lineWidth = wid * (.6 + R() * .8); wrap(g, () => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(t) * l / 2 + k, y + Math.sin(t) * l / 2 - k, x + Math.cos(t) * l, y + Math.sin(t) * l); g.stroke(); }); } };
  const a = noise(s, 75, R), b = noise(s, 20, R), c = noise(s, 5, R), e2 = noise(s, 2, R);
  /* uncoated card: cloudy formation, tooth lit from the upper left, loose fibres */
  const tooth = (x, y) => c(x, y) * 1.2 + e2(x, y), paper = pixels(s, (x, y, o) => { const m = (a(x, y) - .5) * 7 + (b(x, y) - .5) * 5 + (tooth(x, y) - tooth(x + 1, y + 1)) * 8 + (R() - .5) * 7, w = (b(y, x) - .5) * 5; o[0] = 213 + m + w; o[1] = 218 + m; o[2] = 181 + m - w; }, g => {
    hairs(g, 190, 15, 10, .8, () => R() < .5 ? `rgba(255,255,236,${.1 + R() * .22})` : `rgba(104,104,58,${.05 + R() * .12})`);
    for (let i = 0; i < 13; i++) { g.fillStyle = `rgba(88,74,36,${.12 + R() * .26})`; g.beginPath(); g.ellipse(4 + R() * (s - 8), 4 + R() * (s - 8), .4 + R() * .9, .4 + R() * .5, R() * 3, 0, 7); g.fill(); } }, 'image/jpeg');
  /* wool cloth */
  const wool = pixels(s, (x, y, o) => { const k = .82 + (a(y, x) - .5) * .16 + (b(x, y) - .5) * .16 + (c(x, y) - .5) * .22 + (R() - .5) * .2; o[0] = 24 * k; o[1] = 52 * k; o[2] = 41 * k; }, g => hairs(g, 1500, 17, 15, .8, () => R() < .52 ? `rgba(96,142,116,${.05 + R() * .16})` : `rgba(2,12,8,${.12 + R() * .25})`), 'image/jpeg');
  /* where the type did not take ink */
  const w1 = noise(s, 50, R), w2 = noise(s, 3, R), w3 = noise(s, 9, R), worn = pixels(s, (x, y, o) => { const X = x + (w3(x, y) - .5) * 9 + (e2(y, x) - .5) * 3, Y = y + (w3(y, x) - .5) * 9 + (e2(x, y) - .5) * 3, t = w2(X, Y) * .64 + w3(y, x) * .16 + w1(x, y) * .34; o[0] = o[1] = o[2] = 0; o[3] = 255 - 190 * ss(.86, .92, t) - 22 * R() - 34 * w1(y, x) * b(x, y); });
  /* a guillotined sheet: straight, a little soft at the edges, corners knocked round by use */
  const e = (n, f) => Array.from({ length: n }, (_, i) => f((i + 1) / (n + 1) * 100, R() < .06 ? .8 + R() * .9 : R() * .35)), P = v => v.toFixed(2), far = j => `calc(100% - ${P(j)}px)`;
  const edge = ['.4px 4px', '1.3px 1.4px', '4px .3px', ...e(22, (p, j) => `${P(p)}% ${P(j)}px`), far(5) + ' .3px', far(1.6) + ' 1.500px', far(.3) + ' 5px', ...e(34, (p, j) => `${far(j)} ${P(p)}%`), far(.4) + ' ' + far(7), far(2.4) + ' ' + far(2.2), far(7) + ' ' + far(.4), ...e(22, (p, j) => `${P(100 - p)}% ${far(j)}`), '5px ' + far(.3), '1.500px ' + far(1.6), '.3px ' + far(5), ...e(34, (p, j) => `${P(j)}px ${P(100 - p)}%`)];
  const st = document.createElement('style'); st.textContent = `${Q}{--paper:url(${paper});--wool:url(${wool});--worn:url(${worn});--edge:polygon(${edge})}`; document.head.append(st);
}

/* ---------- ink ---------- */
const INKS = [{ a: [248, 112, 90], b: [212, 46, 44], hex: '#c9242c', dk: '#8d0d1b' }];
const NI = 6, PX = 250, blobs = [], cache = {};
/* thickness of wet ink for every pixel of one dab */
function blob(v) {
  if (blobs[v]) return blobs[v];
  const splat = v >= 10, R = rng(901 + v * 131), n1 = noise(PX, 60, R), n2 = noise(PX, 15, R), n3 = noise(PX, 4.2, R), n4 = noise(PX, 2, R), rad = PX * (splat ? .21 : .4), ph = [R() * 6, R() * 6, R() * 6], thin = R() * TAU;
  const lobes = splat ? Array.from({ length: 13 }, (_, i) => ({ t: (i + R() * .9) / 13 * TAU - Math.PI, a: .04 + R() ** 2.6 * .85, w: .05 + R() * .12 })) : [];
  const drops = Array.from({ length: splat ? 42 : 1 + (R() * 3 | 0) }, (_, i) => { const L = splat ? lobes[i % 13] : null, t = L ? L.t + (R() - .5) * .16 : R() * TAU, d = rad * (L ? (i < 13 ? 1 + L.a * .9 : 1.3 + L.a + R() * .7) : 1.07 + R() * .13); return { x: PX / 2 + Math.cos(t) * d, y: PX / 2 + Math.sin(t) * d, r: PX * (splat ? (i < 13 ? .005 + L.w * .1 : .004 + R() * .014) : .004 + R() * .009) }; }).filter(d => Math.hypot(d.x - PX / 2, d.y - PX / 2) < PX * .47);
  const holes = splat ? [] : Array.from({ length: 4 + (R() * 4 | 0) }, () => { const t = thin + (R() - .5) * 2.2, d = rad * (.35 + R() * .58); return { x: PX / 2 + Math.cos(t) * d, y: PX / 2 + Math.sin(t) * d, r: PX * (.005 + R() * .013), k: .5 + R(), t: R() * 3 }; });
  const D = new Float32Array(PX * PX);
  for (let y = 0, i = 0; y < PX; y++) for (let x = 0; x < PX; x++, i++) {
    const dx = x - PX / 2 + .5, dy = y - PX / 2 + .5, r = Math.hypot(dx, dy); if (r > PX * .49) continue;
    const t = Math.atan2(dy, dx); let edge = rad * (1 + .013 * Math.sin(2 * t + ph[0]) + .009 * Math.sin(3 * t + ph[1]) + .006 * Math.sin(7 * t + ph[2])) + (n2(x, y) - .5) * 5 + (n3(x * .8 + y * .6, y * .8 - x * .6 + PX) - .5) * 1.7 + (n4(x, y) - .5) * .9;
    for (const l of lobes) { let q = Math.abs(t - l.t); q = Math.min(q, TAU - q); edge += rad * l.a * Math.exp(-(Math.abs(q / l.w) ** 1.25)); }
    const inside = edge - r; let d = 0;
    if (inside > -1.5) { const rim = Math.exp(-(((inside - 3.2) / 2.7) ** 2)), side = .5 + .5 * Math.cos(t - thin), dry = side * ss(.25, 1, r / rad); d = .72 + (n1(x, y) - .5) * .34 + (n2(x, y) - .5) * .14 + (n3(x, y) - .5) * .13 + (n4(x, y) - .5) * .17 + rim * .27 + .1 * ss(rad * .3, rad, r) - dry * .1;
      const wx = x + (n2(x, y) - .5) * 12, wy = y + (n2(y, x) - .5) * 12, gap = n3(wx * .8 + wy * .6, wy * .8 - wx * .6 + PX) * .62 + n4(wx, wy) * .26 + n2(y, x) * .3; d *= 1 - .8 * ss(.945 - dry * .15, 1.02 - dry * .13, gap);
      for (const h of holes) { const u = x - h.x, w = y - h.y, c = Math.cos(h.t), s = Math.sin(h.t), q = Math.hypot((u * c + w * s) / (1 + h.k), u * s - w * c); if (q < h.r + 3) d *= .12 + .88 * ss(h.r - 1, h.r + 1.6, q + (n4(x, y) - .5) * 2); }
      d *= ss(-1.2, .9, inside); }
    for (const p of drops) { const q = p.r - Math.hypot(x - p.x, (y - p.y)); if (q > -1) d = Math.max(d, (.85 + .3 * Math.exp(-((q - 1.5) ** 2))) * ss(-1, .6, q)); }
    D[i] = d; }
  return blobs[v] = D;
}
function ink(v, k) { const id = v + '-' + k; if (cache[id]) return cache[id]; const D = blob(v), { a, b } = INKS[k]; const u = pixels(PX, (x, y, o) => { const d = D[y * PX + x], m = clamp((d - .7) / .5); for (let j = 0; j < 3; j++) o[j] = a[j] + (b[j] - a[j]) * m; o[3] = clamp(d * 1.18, 0, .97) * 255; }); const im = new Image; im.src = u; im.decode?.().catch(() => {}); return (cache[id] = { u, im }); }
/* light caught by the wet surface */
function shine(v) { const id = 's' + v; if (cache[id]) return cache[id]; const D = blob(v), n = noise(PX, 26, rng(5 + v)), at = (x, y) => D[clamp(y | 0, 0, PX - 1) * PX + clamp(x | 0, 0, PX - 1)]; const u = pixels(PX, (x, y, o) => { o[0] = o[1] = o[2] = 255; const d = at(x, y); if (d < .3) { o[3] = 0; return; } const dx = (x - PX / 2) / PX, dy = (y - PX / 2) / PX, r = Math.hypot(dx, dy), t = Math.atan2(dy, dx), w = (n(x, y) - .5); const lit = ss(.1, .9, -(dx + dy * 1.25) / Math.max(r, .01) * .7), band = ss(.055, .0, Math.abs(r - .33 + w * .07)) * ss(.42, .7, n(y, x) + lit * .3) * lit, slope = clamp((d - at(x - 3, y - 4)) * 1.2); o[3] = clamp(band * .5 + slope * .5 + .04) * 255; }); const im = new Image; im.src = u; im.decode?.().catch(() => {}); return (cache[id] = { u, im }); }
/* how one square is stamped: colour, shape and place never change for that player */
const pose = r => ({ k: 0, v: r(4) * NI | 0, x: (r(1) - .5) * .23, y: (r(2) - .5) * .23, a: (r(0) * 360 | 0) });
const dab = (p, cls = '', src = ink(p.v, p.k).u) => `<i class="ik ${cls}" style="transform:translate(calc(var(--cw)*${p.x.toFixed(3)}),calc(var(--cw)*${p.y.toFixed(3)})) rotate(${p.a}deg)"><img src="${src}" alt="" decoding="sync" draggable="false"></i>`;

/* ---------- objects: a small ray marcher photographs them once, from above ---------- */
const shots = {};
/* map(x, y, a, r) -> distance; paint(...) -> [r, g, b, gloss]. a runs along the object from its tip. */
function shoot(id, W, H, u, ox, oy, lift, map, paint, L) {
  if (shots[id]) return shots[id]; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), im = g.createImageData(W, H), ce = Math.cos(lift), se = Math.sin(lift), loc = (x, y, z) => [x, -y * se + z * ce, y * ce + z * se], C = [0, 2, 15], l = loc(...L), sh = { url: '' }; let y = 0;
  const row = () => { for (let x = 0; x < W; x++) { let dx = (x - ox) / u - C[0], dy = (y - oy) / u - C[1], dz = -C[2]; const n = Math.hypot(dx, dy, dz), D = loc(dx / n, dy / n, dz / n), O = loc(...C); let t = 7.5, best = 9, bt = 0, d = 0; for (let i = 0; i < 70 && t < n + .4; i++) { const px = O[0] + D[0] * t, py = O[1] + D[1] * t, pa = O[2] + D[2] * t; d = map(px, py, pa, Math.hypot(px, py)); if (d < best) { best = d; bt = t; } if (d < .004) break; t += d * .85; }
    const soft = 1.1 / u; if (best > soft) continue; const p = [O[0] + D[0] * bt, O[1] + D[1] * bt, O[2] + D[2] * bt], q = (i, e) => { const v = [...p]; v[i] += e; return map(v[0], v[1], v[2], Math.hypot(v[0], v[1])); }, N = [0, 1, 2].map(i => q(i, .012) - q(i, -.012)), nl = Math.hypot(...N) || 1; N.forEach((v, i) => { N[i] = v / nl; });
    const m = paint(p[0], p[1], p[2], Math.hypot(p[0], p[1])), nd = N[0] * l[0] + N[1] * l[1] + N[2] * l[2], vn = -(N[0] * D[0] + N[1] * D[1] + N[2] * D[2]), o = [p[0] + N[0] * .3, p[1] + N[1] * .3, p[2] + N[2] * .3], ao = clamp(.35 + .65 * map(o[0], o[1], o[2], Math.hypot(o[0], o[1])) / .3), rl = -2 * vn, rf = -(D[0] + 0) , hx = l[0] - D[0], hy = l[1] - D[1], hz = l[2] - D[2], hl = Math.hypot(hx, hy, hz), sp = clamp((N[0] * hx + N[1] * hy + N[2] * hz) / hl);
    const light = (.3 + .2 * clamp(vn) + .62 * ss(-.35, 1, nd)) * ao, gloss = m[3] * (.75 * ss(.93, .995, sp) + .25 * sp ** 14) + m[3] * .16 * (1 - clamp(vn)) ** 3, i = (y * W + x) * 4, wet = m[4] || 0; for (let k = 0; k < 3; k++) im.data[i + k] = clamp((m[k] / 255 * (light + wet * (1 - clamp(vn)) * .25)) + gloss * .8) * 255; im.data[i + 3] = 255 * clamp(1 - (best - .004) / soft); } y++; };
  const end = () => { g.putImageData(im, 0, 0); sh.url = c.toDataURL(); const p = new Image; p.src = sh.url; p.decode?.().catch(() => {}); sh.im = p; };
  sh.step = () => { const t = performance.now(); while (y < H && performance.now() - t < 9) row(); if (y >= H && !sh.url) end(); return !!sh.url; };
  return shots[id] = sh;
}
const rbox = (r, a, R, a0, a1, k) => { const x = r - R + k, y = Math.abs(a - (a0 + a1) / 2) - (a1 - a0) / 2 + k; return Math.hypot(Math.max(x, 0), Math.max(y, 0)) + Math.min(Math.max(x, y), 0) - k; };
const LIGHT = (v => v.map(q => q / Math.hypot(...v)))([-.62, -.5, .78]);
/* the dauber: foam tip, ribbed collar, plastic body full of ink, paper label */
function bottle() {
  const lw = 620, lh = 190, lc = document.createElement('canvas'); lc.width = lw; lc.height = lh; const g = lc.getContext('2d'); g.fillStyle = '#ece8d3'; g.fillRect(0, 0, lw, lh); g.textAlign = 'center'; g.fillStyle = '#1f4e35'; g.fillRect(0, 13, lw, 7); g.fillRect(0, 25, lw, 2.5); g.fillRect(0, lh - 20, lw, 7); g.fillRect(0, lh - 27, lw, 2.5); g.fillStyle = '#bd2430'; g.font = "900 82px 'Barlow Condensed',Impact,sans-serif"; g.fillText('BLEK', lw / 2, 112); g.fillStyle = '#1f4e35'; g.font = "700 25px 'Barlow Condensed',Arial,sans-serif"; g.fillText('RAUTT  Nº 4  60 ML', lw / 2, 146); const lab = g.getImageData(0, 0, lw, lh).data, n = noise(256, 5, rng(3)), n2 = noise(256, 2, rng(4));
  const foam = (r, a) => rbox(r, a, .99, 0, 2, .64), col = (x, y, a, r) => rbox(r, a, 1.12 + .018 * Math.cos(44 * Math.atan2(x, y)) * (a > 1.42 && a < 2.04 ? 1 : 0), 1.3, 2.14, .09), body = (r, a) => Math.max(rbox(r, a, 1.31, 2.02, 5.9, a < 3.8 ? .52 : .17), 2.6 - Math.hypot(r, a - 8.26));
  const map = (x, y, a, r) => Math.min(foam(r, a), a < 2.7 ? col(x, y, a, r) : 9, body(r, a));
  const paint = (x, y, a, r) => { const f = foam(r, a), c = col(x, y, a, r), b = body(r, a); if (f < c && f < b) { const X = x * 46 + y * 21, Y = a * 46 - y * 33 + x * 17, k = n(X + 500, Y + 500) * .24 + n2(Y * .8 - X * .7 + 700, X * .8 + Y * .7 + 700) * .32; return [176 * (.72 + k), 24 * (.6 + k), 32 * (.6 + k), .1, .3]; } if (c < b) return [232, 229, 217, .3];
    if (a > 3.1 && a < 5.1 && r > 1.27) { const i = ((((a - 3.1) / 2 * lh) | 0) * lw + ((Math.atan2(x, y) / Math.PI + 1) / 2 * lw | 0)) * 4; return [lab[i], lab[i + 1], lab[i + 2], .1]; }
    const air = ss(5.2, 5.36, a); return [192 - 14 * air, 32 + 10 * air, 38 + 8 * air, .45, 1.1]; };
  return shoot('btl', 290, 540, 74, 145, 96, .74, map, paint, LIGHT);
}
/* blue pencil, hexagonal, freshly cut */
function pencil() { const n = noise(256, 3, rng(9)), hex = (x, y) => Math.max(Math.abs(y), Math.abs(x * .866 + y * .5), Math.abs(x * .866 - y * .5)) - .5, cone = (r, a) => (r - .05 - a * .27) * .96; return shoot('pcl', 64, 420, 44, 32, 14, .55, (x, y, a, r) => Math.max(hex(x, y), cone(r, a), a - 12, -a), (x, y, a, r) => cone(r, a) > hex(x, y) || a > 11.98 ? (a < .62 ? [36, 56, 142, .2] : [222 + n(x * 90 + 300, a * 9) * 16, 186 + n(x * 90 + 300, a * 9) * 20, 138, .05]) : a > 11.2 ? [226, 222, 204, .3] : [30, 52, 138, .45], LIGHT); }
/* the cap off tonight's bottle: a stamped metal disc */
function cap() { const s = 176, c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d'); g.textAlign = 'center'; g.font = "900 52px 'Barlow Condensed',Impact,sans-serif"; g.fillText('2027', s / 2, s / 2 + 18); g.lineWidth = 2.5; for (const r of [56, 60.5]) { g.beginPath(); g.arc(s / 2, s / 2, r, 0, 7); g.stroke(); } const T = g.getImageData(0, 0, s, s).data, n = noise(s, 22, rng(8)), m = noise(s, 2, rng(6)), tx = (x, y) => { let v = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) v += T[(((y + j | 0) * s + (x + i | 0)) * 4 + 3)] || 0; return v / 2295; };
  const h = (x, y) => { const dx = x - s / 2, dy = y - s / 2, r = Math.hypot(dx, dy) / (s / 2), t = Math.atan2(dy, dx); return 9 * ss(1, .84, r) - 3.4 * ss(.84, .74, r) + 2.6 * ss(.3, .9, 1 - r) + 3.2 * tx(x, y) + 1.1 * Math.cos(24 * t) * ss(.8, .93, r) + n(x, y) * .8; };
  return pixels(s, (x, y, o) => { const r = Math.hypot(x - s / 2, y - s / 2), nx = (h(x - 1, y) - h(x + 1, y)) / 2, ny = (h(x, y - 1) - h(x, y + 1)) / 2, z = 1 / Math.hypot(nx, ny, 1.1), v = clamp(.56 - (nx * .62 + ny * .72) * z * .62 + (m(x, y) - .5) * .07 + (n(y, x) - .5) * .16 - (x + y - s) / s * .1); const q = v < .5 ? v * 2 : (v - .5) * 2, A = v < .5 ? [52, 38, 17] : [176, 146, 82], B = v < .5 ? [176, 146, 82] : [255, 244, 208]; for (let k = 0; k < 3; k++) o[k] = A[k] + (B[k] - A[k]) * q; o[3] = 255 * ss(s / 2 - .4, s / 2 - 1.8, r); }); }

const float = (html, cls, x, y, w) => { const d = document.createElement('div'); d.className = 'st-f ' + cls; d.innerHTML = html; d.style.cssText = `left:${x}px;top:${y}px;width:${w}px`; d.dataset.t = ID; document.body.append(d); return d; };
const sweep = () => document.querySelectorAll('.st-f').forEach(e => e.remove());

/* the whole sheet gives under the hand; title and board move as one piece */
function dip(board, x, y, spring, k = 1) { const l = board.parentNode.querySelector('.logo'), b = board.getBoundingClientRect(), dx = clamp((x - b.left) / b.width) - .5, dy = clamp((y - b.top) / b.height) - .5, f = [{ transform: `translate(${(dx * 2.4 * k).toFixed(2)}px,${((1.6 + dy * 1.6) * k).toFixed(2)}px) scale(${1 - .009 * k})` }, { transform: 'none' }]; for (const e of [board, l]) if (e) spring(e, f, { stiffness: 480, damping: 13 }); }

/* ---------- the pencil ring around four in a row ---------- */
const RUNS = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) for (const [a, b] of [[0, 1], [1, 0], [1, 1], [1, -1]]) if (r + a * 3 < 5 && c + b * 3 < 5 && c + b * 3 >= 0) RUNS.push([0, 1, 2, 3].map(i => (r + a * i) * 5 + c + b * i));
function ring(l, W, H) { const cw = W / 5, ch = H / 5, p = i => [(i % 5 + .5) * cw, ((i / 5 | 0) + .5) * ch], a = p(l[0]), b = p(l[3]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len, diag = Math.abs(ux * uy) > .1, A = len / 2 + (Math.abs(ux) * cw + Math.abs(uy) * ch) * (diag ? .42 : .5), B = (Math.abs(uy) * cw + Math.abs(ux) * ch) * (diag ? .42 : .5), pw = (v, e) => Math.sign(v) * Math.abs(v) ** e; let d = ''; for (let i = 0; i <= 64; i++) { const q = i / 64, t = -2.5 + q * TAU * 1.07, g = 1 + (q - .5) * .05 + Math.sin(t * 2 + l[0]) * .012, x = pw(Math.cos(t), .5) * A * g, y = pw(Math.sin(t), .62) * B * (g + .02 * Math.sin(t * 3 + l[3])); d += (i ? 'L' : 'M') + (mx + ux * x - uy * y).toFixed(1) + ' ' + (my + uy * x + ux * y).toFixed(1); } return d; }
function rings(grid, live) { // draws what is missing, removes what no longer holds
  const on = i => grid.children[i]?.classList.contains('w') && grid.children[i].classList.contains('x'), have = new Set, W = grid.clientWidth, H = grid.clientHeight;
  grid.querySelectorAll('.pen').forEach(s => { if (s.dataset.l.split(',').every(on)) have.add(s.dataset.l); else s.animate([{ opacity: 1 }, { opacity: 0 }], 180).finished.then(() => s.remove(), () => s.remove()); });
  for (const l of RUNS) { if (!l.every(on) || have.has(l + '')) continue; const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), d = ring(l, W, H); s.setAttribute('class', 'pen'); s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('preserveAspectRatio', 'none'); s.dataset.l = l; s.innerHTML = `<path d="${d}" pathLength="100"/><path class="p2" d="${d}" pathLength="100"/>`; grid.append(s); if (live) draw(s); }
}
const EASE = 'cubic-bezier(.5,.05,.25,1)';
function draw(svg) { const p = svg.firstElementChild, T = 720, m = svg.getScreenCTM(), L = p.getTotalLength(), fr = []; for (const q of svg.children) q.animate([{ strokeDasharray: '100 100', strokeDashoffset: 100 }, { strokeDasharray: '100 100', strokeDashoffset: 0 }], { duration: T, easing: EASE, fill: 'backwards' }); for (let i = 0; i <= 28; i++) { const a = p.getPointAtLength(L * i / 28).matrixTransform(m); fr.push({ transform: `translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) rotate(${(-36 + Math.sin(i * .7) * 4).toFixed(1)}deg)` }); }
  const e = float(pencil().url ? `<img src="${pencil().url}" alt="">` : '', 'pcl', 0, 0, 27); e.animate(fr, { duration: T, easing: EASE, fill: 'forwards' }); setTimeout(() => { const z = fr[28].transform; S.spring(e, [{ transform: z, opacity: 1 }, { transform: z + ' translate(60px,120px) rotate(-16deg)', opacity: 0 }], { stiffness: 150, damping: 20, keep: 1 }).finished.then(() => e.remove(), () => e.remove()); }, T + 40); }

const CONF = ['#c9242c', '#e9e4cb', '#d2d7b0', '#2b6245', '#c9a656'];
const pop = (fx, x, y, ang, n = 26, v = 1) => fx.burst({ x, y, n, colors: CONF, shapes: ['dot', 'dot', 'strip'], speed: [200 * v, 600 * v], size: [2.2, 4.2], angle: ang, arc: 1.1, gravity: 640, drag: 2.4, life: [1, 1.9], flip: true, fade: 4 });
const thud = (sfx, v = 1, at = 0) => { sfx.noise({ t: .11, vol: .42 * v, f: 420, to: 130, at }); sfx.tone({ f: 128, to: 58, t: .1, vol: .2 * v, at }); };
const squeak = (sfx, at) => { sfx.tone({ f: 760, to: 1380, t: .065, vol: .016, at }); sfx.noise({ t: .06, vol: .05, f: 2300, q: 3, type: 'bandpass', at }); };
let turn = 0, timers = []; const later = (f, ms) => { const t = setTimeout(f, S.calm ? 0 : ms); timers.push(t); return t; };

S.theme({
  id: ID, name: 'Stimpill', bar: '#1a3d2f',
  fonts: 'family=Barlow+Condensed:wght@700;900&family=Old+Standard+TT:wght@700',
  fit: { w: .77, h: .68 }, ratio: 1.48,
  css: `
${Q}{--g:#1f4e35;--rd:#bd2430;--bg:#17382b;--ink:#1b4730;--accent:#bd2430;--accent-ink:#fbf5df;--btn:#e4e3c6;--btn-ink:#1b4730;--alt:#d9ddba;--alt-ink:#1b4730;--sheet:#d6dab8;--sheet-ink:#173d29;--sheet-dim:#42593f;--field:#f1f1dc;--field-ink:#173d29;--line:rgba(23,61,41,.26);--fd:'Barlow Condensed','Arial Narrow',sans-serif;--ft:'Barlow Condensed','Arial Narrow',sans-serif;--r:2px;--pad:7px;--gap:0px;--party:#17382b;--party-ink:#173d29;--w:min(100vw,560px);--ttl:calc((var(--w) - 32px)*.1735);--sub:19px;--lh:calc(var(--ttl) + var(--sub) + 28px);--tilt:-.35deg}
${Q} #app{padding-bottom:calc(6px + env(safe-area-inset-bottom))}
${Q} #top{padding:0 3px;height:46px}
${Q} #decor{background:var(--wool) 0 0/200px,#17382b}
${Q} #decor .vig{position:absolute;inset:0;background:radial-gradient(90% 60% at 12% 0,rgba(226,240,214,.17),transparent 70%),linear-gradient(155deg,transparent 40%,rgba(0,10,6,.5))}
${Q} #decor .cap{position:absolute;width:39px;height:39px;left:calc(50% + 50px);top:4px;transform:rotate(-17deg);border-radius:50%;background:var(--cap) center/100% no-repeat;box-shadow:1px 2px 2px rgba(0,8,4,.7),3px 6px 8px rgba(0,8,4,.5)}

/* the sheet of card */
${Q} .board{--top:var(--lh);z-index:2;padding:0 11px 27px;rotate:var(--tilt);align-items:flex-start}
${Q} #cg .board{--top:0px;padding:12px 12px 14px;rotate:0deg}
${Q} .board::after{content:'';position:absolute;z-index:-2;inset:calc(3px - var(--top)) 2px 2px 2px;border-radius:4px;box-shadow:0 0 1.500px rgba(0,8,4,.8),1px 2px 3px rgba(0,8,4,.5),3px 7px 12px rgba(0,8,4,.42),8px 20px 34px rgba(0,8,4,.42)}
${Q} .board::before{content:'';position:absolute;z-index:-1;inset:calc(-1*var(--top)) 0 0 0;clip-path:var(--edge);background:linear-gradient(90deg,rgba(255,255,242,.8),transparent 1.200px calc(100% - 1.400px),rgba(92,88,50,.5)),linear-gradient(rgba(255,255,242,.85),transparent 1.200px calc(100% - 1.600px),rgba(92,88,50,.6)),linear-gradient(-137deg,rgba(255,255,240,.4) 15px,rgba(98,94,54,.3) 16px,rgba(98,94,54,.05) 20px,transparent 27px),linear-gradient(90deg,rgba(120,106,56,.15),transparent 9px calc(100% - 10px),rgba(120,106,56,.18)),linear-gradient(rgba(120,106,56,.12),transparent 10px calc(100% - 14px),rgba(120,106,56,.2)),linear-gradient(178.600deg,transparent 57.900%,rgba(94,92,52,.15) 58%,rgba(255,255,240,.32) 58.150%,transparent 58.700%),linear-gradient(150deg,rgba(255,255,238,.3),transparent 45%,rgba(84,88,50,.13)),var(--paper) 0 0/210px}
/* printing: ink pressed into the sheet leaves a lit lower lip */
${Q} .logo{z-index:3;height:var(--lh);margin:0 9px;padding:0;rotate:var(--tilt);transform-origin:50% calc(50vh + 2px);line-height:1;filter:drop-shadow(0 .8px 0 rgba(255,255,240,.7))}
${Q} .logo svg{position:absolute;left:0;top:0;width:100%;height:auto;overflow:visible;-webkit-mask:var(--worn) 0 0/170px;mask:var(--worn) 0 0/170px}
${Q} .logo .sb{-webkit-mask:none;mask:none}
${Q} .grid::before{content:'';position:absolute;inset:-2px;z-index:0;pointer-events:none;border:3px solid var(--g);background:linear-gradient(90deg,transparent calc(100% - 1.800px),var(--g) 0) .9px 0/20% 100%,linear-gradient(transparent calc(100% - 1.800px),var(--g) 0) 0 .9px/100% 20%;-webkit-mask:var(--worn) 11px 40px/190px;mask:var(--worn) 11px 40px/190px}
${Q} .grid::after{content:attr(data-no);position:absolute;right:-1px;top:calc(100% + 5px);font:700 15px/1 'Old Standard TT',Georgia,serif;letter-spacing:.09em;color:var(--rd);white-space:nowrap;transform:rotate(-.5deg)}
${Q} .c[data-i="20"]::after{content:'GAMLÁRSKVÖLD 2026';position:absolute;left:-1px;top:calc(100% + 8px);font:700 11px/1 var(--ft);letter-spacing:.14em;color:var(--g);white-space:nowrap}
${Q} #cg .grid::after,${Q} #cg .c::after{content:none}
${Q} .c,${Q} .c.x{isolation:auto;z-index:auto}
${Q} .c .txt{--cell-font:var(--st-cell,var(--ft));font-weight:700;line-height:1.06;color:#17432c;text-shadow:0 .7px 0 rgba(255,255,240,.65);transition:color .12s .1s}
${Q} .c.x .txt{color:#07190f;text-shadow:none}
${Q} .c.h.has .txt{top:10%}
${Q} .c .hint{color:#2c5b40;opacity:1;font-weight:700;letter-spacing:.03em;top:6.500%}
${Q} .c.x .hint{color:#0b2015}
${Q} .c.e .hint{opacity:.9}
${Q} .c.sel .bg{outline:0;background:rgba(255,255,236,.7);box-shadow:inset 0 0 0 3px var(--rd)}
${Q} .c .ob{background:#1b4730;box-shadow:0 0 0 2px #f1f1dc}
${Q} #cg .c.w .bg{background:rgba(255,240,150,.4)}
/* ink */
${Q} .mk{mix-blend-mode:multiply}
${Q} .ik{position:absolute;left:50%;top:50%;width:calc(var(--cw)*1.380);height:calc(var(--cw)*1.380);margin:calc(var(--cw)*-.69) 0 0 calc(var(--cw)*-.69)}
${Q} .ik img{display:block;width:100%;height:100%}
${Q} .c>.gl{inset:0;z-index:3}
${Q} .pen{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none;mix-blend-mode:multiply}
${Q} .pen path{fill:none;stroke:#2b479f;stroke-width:3.400;stroke-linecap:round;stroke-linejoin:round;opacity:.82}
${Q} .pen .p2{stroke:#1c3180;stroke-width:1.300;opacity:.6;transform:translate(.7px,.9px)}
${Q}.st-f{position:fixed;z-index:40;pointer-events:none;will-change:transform,opacity}
${Q}.st-f>img{display:block;width:100%;height:auto}
${Q}.btl{transform-origin:50% 17.780%}
${Q}.pcl{filter:drop-shadow(3px 6px 4px rgba(20,20,6,.4));margin:-6px 0 0 -13.500px;transform-origin:50% 6px}
${Q}.shd{background:radial-gradient(closest-side,rgba(20,20,6,.6),rgba(20,20,6,.32) 45%,transparent);transform-origin:50% 14%}
${Q}.blt .bl{position:absolute;inset:0;background:linear-gradient(140deg,rgba(255,255,255,.5),transparent 60%,rgba(80,76,60,.14)),var(--paper) 30px 60px/210px,#efe4c8;background-blend-mode:normal,luminosity,normal;box-shadow:0 0 1px rgba(20,20,6,.6),2px 5px 9px rgba(20,20,6,.38)}
${Q}.blt .so{position:absolute;inset:0;mix-blend-mode:multiply;opacity:0}
/* controls: cut from the same card */
${Q} .pill{position:relative;background:linear-gradient(150deg,rgba(255,255,240,.4),transparent 60%),var(--paper) 0 0/210px;border-radius:2px;font-weight:700;font-size:17px;letter-spacing:.01em;min-height:36px;height:36px;box-shadow:inset 0 1px 0 rgba(255,255,242,.7),inset 0 -1px 0 rgba(92,88,50,.4),1px 2px 3px rgba(0,8,4,.6),3px 6px 9px rgba(0,8,4,.3)}
${Q} .pill::after{content:'';position:absolute;inset:-5px}
${Q} #tag{border-radius:2px;font-size:14px;letter-spacing:.02em;box-shadow:1px 2px 3px rgba(0,8,4,.5)}
${Q} #bar{padding:12px 6px 0;color:#eeeed6;min-height:74px}
${Q} #msg{font-size:18px;font-weight:700;line-height:1.12;text-shadow:0 1px 2px rgba(0,8,4,.8)}
${Q} #msg b{font-weight:900}
${Q} #msg .num{font-size:31px;font-weight:900;line-height:.95}
${Q} .btn,${Q} #acts .btn,${Q} #acts .btn.alt,${Q} .sheet .btn.alt{background:linear-gradient(150deg,rgba(255,255,248,.62),rgba(255,255,248,.3)),var(--paper) 0 0/210px;color:var(--btn-ink);border-radius:2px;font-weight:900;font-size:21px;letter-spacing:.015em;padding:6px 22px;box-shadow:inset 0 1px 0 rgba(255,255,248,.8),inset 0 -1px 0 rgba(92,88,50,.42),1px 2px 3px rgba(0,8,4,.5),3px 7px 11px rgba(0,8,4,.3)}
${Q} #acts .btn.hot,${Q} .panel .btn,${Q} .sheet .btn:not(.alt),${Q} #party .btn{background:var(--paper) 0 0/210px,#c9303a;background-blend-mode:multiply;color:#fffaf0}
${Q} #acts .btn.hot{font-size:24px}
${Q} .btn::before{content:'';position:absolute;inset:4px;border:1px solid currentColor;opacity:.5}
${Q} .panel{background:linear-gradient(150deg,rgba(255,255,248,.55),rgba(255,255,248,.2)),var(--paper) 40px 20px/210px;border-radius:2px;box-shadow:inset 0 1px 0 rgba(255,255,248,.9),1px 2px 3px rgba(20,20,6,.45),6px 14px 28px rgba(20,20,6,.42);rotate:.8deg;width:min(calc(100% - 44px),326px);align-self:center;padding:24px 22px 14px}
${Q} .panel label,${Q} .sheet h2{font-weight:900;color:var(--rd);font-size:34px;letter-spacing:-.003em;line-height:1}
${Q} input[type=text]{border-width:2px;font-size:22px;box-shadow:inset 0 2px 4px rgba(60,60,20,.2)}
${Q} .link{font-size:17px;font-weight:700}
${Q} .sheet .in{background:var(--paper) 0 0/210px,#d6dab8;border-radius:3px 3px 0 0}
${Q} .sheet.top .in{border-radius:0 0 3px 3px;box-shadow:0 8px 24px rgba(0,8,4,.5)}
${Q} .grab{background:var(--paper) 0 0/210px;border-radius:3px 3px 0 0}
${Q} .hd span,${Q} #ch,${Q} #chp,${Q} #share p,${Q} #rows .v{font-size:17px;font-weight:700}
${Q} .item,${Q} #rows button{font-size:21px}
${Q} #rows .n{font-weight:900;font-size:25px}
${Q} #rows .b .v{border-radius:2px}
${Q} #rl li{font-size:18px;line-height:1.25;font-weight:700}${Q} #rl li::before{font-weight:900;font-size:27px;color:var(--rd)}
${Q} #wall button{font-size:18px}${Q} #wall button:nth-child(5n+1){font-weight:900;font-size:28px}${Q} #wall button:nth-child(7n+3){font-size:22px}
${Q} #who button{background:#e8e8ce;font-size:21px}
${Q} #qr{border-radius:2px}
${Q} .sc{font-size:17px}
${Q} #toast{border-radius:2px;background:#12311f;color:#f3f3dc;font-size:18px}
/* bingo */
${Q} #pdecor{background:var(--wool) 0 0/200px,#17382b}
${Q} #pdecor .vig{position:absolute;inset:0;background:radial-gradient(90% 60% at 12% 0,rgba(226,240,214,.16),transparent 70%),linear-gradient(155deg,transparent 40%,rgba(0,10,6,.5))}
${Q} #pdecor .ps{position:absolute;inset:18px max(11px,calc(50% - 272px)) calc(18px + env(safe-area-inset-bottom));filter:drop-shadow(1px 2px 2px rgba(0,8,4,.55)) drop-shadow(5px 14px 18px rgba(0,8,4,.5));rotate:-.5deg}
${Q} #pdecor .pp{position:absolute;inset:0;clip-path:var(--edge);background:linear-gradient(-137deg,rgba(255,255,240,.4) 15px,rgba(98,94,54,.3) 16px,rgba(98,94,54,.05) 20px,transparent 27px),linear-gradient(90deg,rgba(255,255,242,.8),transparent 1.200px calc(100% - 1.400px),rgba(92,88,50,.5)),linear-gradient(150deg,rgba(255,255,238,.34),transparent 45%,rgba(84,88,50,.14)),var(--paper) 0 0/210px}
${Q} #pdecor .pf{position:absolute;inset:11px;border:solid var(--g);border-width:3px 0;-webkit-mask:var(--worn) 0 0/190px;mask:var(--worn) 0 0/190px}
${Q} #pdecor .pf::after{content:'';position:absolute;inset:3px 0;border:solid var(--g);border-width:1px 0}
${Q} #pdecor .ik{mix-blend-mode:multiply;margin:0;height:auto}
${Q} #party .in{padding:46px 34px calc(150px + env(safe-area-inset-bottom));gap:12px}
${Q} #pt{font-weight:900;font-size:min(28vw,150px);letter-spacing:-.005em;color:var(--rd);line-height:.8;padding:.17em .13em .13em;border:.05em solid;rotate:-5deg;margin-bottom:10px;-webkit-mask:var(--worn) 60px 0/190px;mask:var(--worn) 60px 0/190px;position:relative;white-space:nowrap}
${Q} #pt::after{content:'';position:absolute;inset:.03em;border:.012em solid}
${Q} #pw{color:#173d29;font-size:min(11vw,50px);font-weight:900;line-height:1}
${Q} #pl{font-size:21px;font-weight:700;gap:4px;color:#173d29;line-height:1.2}
${Q} #pb{margin-top:6px}
${Q} #party .btn{min-height:56px;font-size:24px}
@media (min-height:760px){${Q}{--sub:21px}${Q} .logo{margin:0 9px}}
@media (min-height:900px){${Q} .board{margin-bottom:44px}${Q} #cg .board{margin-bottom:0}}
@media (max-height:560px){${Q}{--sub:0px;--lh:calc(var(--ttl) + 21px)}${Q} .logo{margin:0 9px;visibility:visible!important}${Q} .logo .sb{display:none}${Q} #top{height:42px}${Q} .board{padding-bottom:24px}${Q} #bar{min-height:60px;padding-top:8px}${Q} #party .in{padding-bottom:110px}}`,
  get decor() { prep(); return '<div class="cap"></div><div class="vig"></div>'; },
  logo: `<svg viewBox="0 0 352 92"><path d="M0 11.500h352" stroke="#1f4e35" stroke-width="3"/><path d="M0 15.500h352" stroke="#1f4e35" stroke-width="1"/><text x="-1.500" y="79.500" textLength="355" lengthAdjust="spacing" style="font:900 82px 'Barlow Condensed',Impact,sans-serif" fill="#bd2430" stroke="#a01925" stroke-width=".5">SKAUPINGO</text></svg><svg class="sb" viewBox="0 0 352 112"><text x="0" y="98" textLength="352" lengthAdjust="spacing" style="font:700 15.500px 'Barlow Condensed','Arial Narrow',sans-serif" fill="#1f4e35">ÁRAMÓTASKAUPIÐ 31. DESEMBER KL. 22:30</text></svg>`,
  thumb: `<svg viewBox="0 0 124 158"><rect width="124" height="158" fill="#17382b"/><g transform="rotate(-1.200 62 79)"><path d="M12 14h104v136H12z" fill="#04120c" opacity=".55"/><path d="M10 10h104v136H10z" fill="#d4d9b4"/><path d="M16 17h92M16 19.500h92" stroke="#1f4e35" stroke-width="1"/><text x="15.500" y="39" textLength="93" lengthAdjust="spacingAndGlyphs" font-family="'Barlow Condensed',Impact,sans-serif" font-size="24" font-weight="900" fill="#bd2430">SKAUPINGO</text><path d="M16 45h92v92H16zM16 63.400h92M16 81.800h92M16 100.200h92M16 118.600h92M34.400 45v92M52.800 45v92M71.200 45v92M89.600 45v92" fill="none" stroke="#1f4e35" stroke-width="1.500"/><text x="108" y="143" text-anchor="end" font-family="Georgia,serif" font-weight="700" font-size="5" fill="#bd2430">Nº 4417</text></g><g fill="#d9503f" style="mix-blend-mode:multiply" opacity=".92"><circle cx="44.500" cy="55" r="11.200"/><circle cx="25" cy="92" r="11.200"/><circle cx="81.500" cy="72" r="11.200"/><circle cx="63" cy="109.500" r="11.200"/><circle cx="98" cy="127" r="11.200"/></g></svg>`,
  partyDecor: '<div class="vig"></div><div class="ps"><div class="pp"><div class="pf"></div></div></div>',

  cell(b, { i, r }) { if (!i && b.parentNode) b.parentNode.dataset.no = 'Nº ' + String(1000 + r(6) * 8999 | 0); },
  mark: ({ r }) => { prep(); return dab(pose(r)); },

  stamp(b, { r, mk, fx, spring, sfx, calm, board, grid }) {
    const p = pose(r), a = fx.at(b), cw = grid.clientWidth / 5, x = a.x + p.x * cw, y = a.y + p.y * cw, im = mk.querySelector('img'), HIT = 115;
    if (calm) { thud(sfx); later(() => rings(grid), 0); return; }
    /* the bottle comes in from the hand's side, its shadow runs to meet it */
    const u = cw / 66, sh = float('', 'shd', x - 62 * u, y - 34 * u, 124 * u), bw = cw * .5 * 290 / 74, pic = bottle().url, e = float(pic ? `<img src="${pic}" alt="">` : '', 'btl', x - bw / 2, y - bw * 96 / 290, bw), at = (dx, dy, rot, s, sy = 1) => `translate(${dx * u}px,${dy * u}px) rotate(${rot}deg) scale(${s},${s * sy})`; sh.style.height = 205 * u + 'px';
    const down = at(0, 0, -36, 1), up = at(74, 96, -30, 1.34);
    e.animate([{ transform: up, opacity: 0 }, { opacity: 1, offset: .3 }, { transform: down, opacity: 1 }], { duration: HIT, easing: 'cubic-bezier(.5,.1,.85,.65)', fill: 'forwards' });
    sh.animate([{ transform: 'translate(26px,150px) rotate(-14deg) scale(1.3)', opacity: 0 }, { transform: 'rotate(-20deg)', opacity: 1 }], { duration: HIT, easing: 'cubic-bezier(.5,.1,.85,.65)', fill: 'forwards' });
    /* wet ink: shine on top, a darker coat underneath, both dry away */
    const gl = document.createElement('span'); gl.className = 'gl'; gl.innerHTML = dab(p, '', shine(p.v).u); b.append(gl); mk.insertAdjacentHTML('beforeend', dab(p, 'wet')); const wet = mk.lastElementChild.firstElementChild, gi = gl.querySelector('img');
    spring(im, [{ transform: 'scale(.8)', opacity: 0 }, { opacity: 1, offset: .05 }, { transform: 'none', opacity: 1 }], { stiffness: 620, damping: 17, delay: HIT });
    wet.animate([{ opacity: 0 }, { opacity: 0 }], { duration: HIT, fill: 'both' }); gi.animate([{ opacity: 0 }, { opacity: 0 }], { duration: HIT, fill: 'both' });
    thud(sfx, 1, HIT / 1000 - .012); squeak(sfx, .235);
    later(() => { b._p?.cancel();
      spring(e, [{ transform: at(-1, -2, -37, 1.035, .93) }, { transform: down }], { stiffness: 700, damping: 16 });
      dip(board, x, y, spring); fx.burst({ x, y, n: 5, colors: [INKS[p.k].hex, INKS[p.k].dk], size: [.8, 2.1], speed: [150, 330], gravity: 500, drag: 5, life: [.22, .4] });
      wet.animate([{ opacity: .85 }, { opacity: .7, offset: .3 }, { opacity: 0 }], { duration: 620, easing: 'ease-in-out', fill: 'both' }).finished.then(() => wet.parentNode?.remove(), () => {});
      gi.animate([{ opacity: 1 }, { opacity: .95, offset: .38 }, { opacity: 0 }], { duration: 560, easing: 'ease-in-out', fill: 'both' }).finished.then(() => gl.remove(), () => gl.remove());
    }, HIT);
    later(() => { /* lift off with a small wobble */
      const o = { stiffness: 125, damping: 13, keep: 1 }; spring(e, [{ transform: down }, { transform: at(9, 6, -44, 1.05), offset: .14 }, { transform: at(30, 44, -28, 1.16), offset: .5 }, { transform: at(86, 128, -33, 1.4) }], o); spring(sh, [{ transform: 'rotate(-20deg)' }, { transform: 'translate(34px,190px) rotate(-14deg) scale(1.35)' }], o);
      for (const n of [e, sh]) n.animate([{ opacity: 1 }, { opacity: 1, offset: n === e ? .5 : .1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished.then(() => n.remove(), () => n.remove()); }, HIT + 95);
    later(() => { if (grid.querySelector('.pen')) rings(grid, true); }, 620);
  },

  async unmark(b, { r, mk, fx, spring, sfx, calm, grid, wait }) {
    const p = pose(r), a = fx.at(b), cw = grid.clientWidth / 5, x = a.x + p.x * cw, y = a.y + p.y * cw; b.querySelector('.gl')?.remove(); later(() => rings(grid), 0); if (calm) return;
    /* a square of blotting paper is pressed on and lifts the ink out */
    const w = cw * 1.3, e = float(`<div class="bl"></div><div class="so">${dab({ ...p, x: 0, y: 0 })}</div>`, 'blt', x - w / 2, y - w / 2, w), ik = mk.firstElementChild?.firstElementChild, soak = e.lastChild, q = p.a % 14 - 7, T = (dx, dy, q, s) => `translate(${dx}px,${dy}px) rotate(${q}deg) scale(${s})`; e.style.height = w + 'px'; e.style.setProperty('--cw', cw + 'px');
    e.animate([{ transform: T(34, 58, q + 15, 1.26), opacity: 0 }, { opacity: 1, offset: .1 }, { transform: T(0, 0, q, .985), offset: .27, easing: 'ease-out' }, { transform: T(0, 1, q + 1.5, 1), offset: .42, easing: 'ease-in' }, { transform: T(0, 0, q, .985), opacity: 1, offset: .56, easing: 'cubic-bezier(.4,0,.8,.7)' }, { opacity: 1, offset: .82 }, { transform: T(36, 74, q + 19, 1.24), opacity: 0 }], { duration: 350, easing: 'cubic-bezier(.4,0,.9,.7)', fill: 'forwards' }).finished.then(() => e.remove(), () => e.remove());
    soak.animate([{ opacity: 0 }, { opacity: 0, offset: .27 }, { opacity: .5, offset: .56 }, { opacity: .62 }], { duration: 350, fill: 'forwards' });
    sfx.noise({ t: .06, vol: .16, f: 900, to: 400, at: .085 }); sfx.noise({ t: .11, vol: .1, f: 3400, to: 1800, q: .6, type: 'bandpass', at: .2 });
    await Promise.all([ik?.animate([{ opacity: 1 }, { opacity: 1, offset: .26 }, { opacity: .3, offset: .45 }, { opacity: .16, offset: .62 }, { opacity: 0 }], { duration: 350, fill: 'forwards' }).finished, wait(350)]);
  },

  line(cells, { fx, spring, sfx, calm, board, grid }) {
    rings(grid, !calm); if (calm) return; const c = cells.map(e => fx.at(e));
    for (let i = 0; i < 9; i++) sfx.noise({ t: .07, vol: .05, f: 2400 + (i % 3) * 500, q: 1.5, type: 'bandpass', at: i * .075 }); // pencil on card
    cells.forEach((e, k) => later(() => { const im = e.querySelector('.mk img'); if (!im) return; spring(im, [{ transform: 'none' }, { transform: 'scale(1.13)', offset: .22 }, { transform: 'none' }], { stiffness: 330, damping: 13 }); spring(e.querySelector('.txt'), [{ transform: 'none' }, { transform: 'scale(1.16)', offset: .22 }, { transform: 'none' }], { stiffness: 330, damping: 13 }); pop(fx, c[k].x, c[k].y, -Math.PI / 2, 15); thud(sfx, .55); dip(board, c[k].x, c[k].y, spring, .8); }, 640 + k * 95));
    later(() => { const b = fx.at(board); pop(fx, b.x - b.w / 2, b.y + b.h * .42, -1.15, 34); pop(fx, b.x + b.w / 2, b.y + b.h * .42, -1.99, 34); sfx.noise({ t: .16, vol: .2, f: 1500, to: 300 }); }, 1060);
  },

  enter({ app }) {
    const g = app.querySelector('.grid'), lk = [...document.querySelectorAll('link[rel=stylesheet]')].find(l => l.href.includes('Old+Standard')), job = ++turn, still = () => job === turn && g.isConnected; requestAnimationFrame(() => requestAnimationFrame(() => still() && rings(g)));
    /* measure the guesses again once our own type has arrived, then photograph the objects in idle slices */
    (lk && !lk.sheet ? new Promise(ok => { lk.addEventListener('load', ok); setTimeout(ok, 6000); }) : Promise.resolve()).then(() => Promise.all(['700', '900'].map(w => document.fonts.load(w + " 20px 'Barlow Condensed'", 'Aðþæö')))).catch(() => {}).then(() => {
      if (!document.getElementById('st-late')) { const st = document.createElement('style'); st.id = 'st-late'; st.textContent = `${Q}{--st-cell:'Barlow Condensed',Arial,sans-serif;--cap:url(${cap()})}`; document.head.append(st); } if (!still()) return; S._.paint();
      const warm = () => { if (!still()) return; if (!(bottle().step() && pencil().step())) timers.push(setTimeout(warm, 8)); }; timers.push(setTimeout(warm, 120)); });
  },
  leave() { turn++; timers.forEach(clearTimeout); timers = []; sweep(); },

  party({ fx, spring, sfx, root, decor, calm }) {
    decor.querySelectorAll('.ik').forEach(e => e.remove()); const pp = decor.querySelector('.pp'), W = pp.clientWidth, H = pp.clientHeight, t = root.querySelector('#pt');
    const put = (v, k, x, y, w, a) => { const i = document.createElement('i'); i.className = 'ik'; i.style.cssText = `left:${x}px;top:${y}px;width:${w}px;transform:translate(-50%,-50%) rotate(${a}deg)`; i.innerHTML = `<img src="${ink(v, k).u}" alt="" decoding="sync">`; pp.append(i); return i.firstChild; };
    const o = root.getBoundingClientRect(), r = t.getBoundingClientRect(), cx = r.left + r.width / 2, box = pp.getBoundingClientRect(), ty = t.offsetTop + t.offsetHeight / 2 - box.top, B = root.querySelector('.btn'), top = B.getBoundingClientRect().bottom - box.top, room = H - 22 - top, dw = Math.min(W * .235, room * 1.1);
    const sp = [put(11, 0, W * .2, ty - 54, W * .66, 20)], dots = room > 46 ? [0, 1, 2, 3].map(i => { const x = W / 2 + (i - 1.5) * dw * .93 + [2, -3, 3, -1][i], y = top + room / 2 + [-3, 4, -2, 3][i]; return [put([1, 4, 0, 3][i], 0, x, y, dw * 1.25, i * 77), box.left + x, box.top + y, 0]; }) : [];
    if (calm) return;
    t.getAnimations().forEach(a => a.cancel()); const HIT = 420; [...sp, ...dots.map(d => d[0])].forEach(e => { e.style.opacity = 0; });
    /* the rubber stamp slams down */
    t.animate([{ transform: 'translateY(30px) scale(2.7) rotate(9deg)', opacity: 0 }, { opacity: .9, offset: .45 }, { transform: 'scale(.95)', opacity: 1 }], { duration: 230, delay: HIT - 230, easing: 'cubic-bezier(.6,0,.9,.5)', fill: 'backwards' });
    later(() => { thud(sfx, 1.6); spring(t, [{ transform: 'scale(.94)' }, { transform: 'none' }], { stiffness: 520, damping: 11 }); spring(pp.parentNode, [{ transform: 'translateY(9px) scale(.972)' }, { transform: 'none' }], { stiffness: 380, damping: 10 }); fx.shake(root.querySelector('.in'), 7);
      sp.forEach((e, i) => { e.style.opacity = 1; spring(e, [{ transform: 'scale(.25)' }, { transform: 'none' }], { stiffness: 560, damping: 19, delay: i * 30 }); });
      for (const k of [0]) fx.burst({ x: cx, y: r.top + r.height / 2, n: 26, colors: [INKS[k].hex, INKS[k].dk], size: [1, 3.4], speed: [260, 720], gravity: 700, drag: 3.2, life: [.4, .8] }); }, HIT);
    dots.forEach(([e, x, y, k], i) => later(() => { e.style.opacity = 1; spring(e, [{ transform: 'scale(.6)' }, { transform: 'none' }], { stiffness: 560, damping: 13 }); thud(sfx, .45); pop(fx, x, y, -Math.PI / 2, 12, .7); }, 1150 + i * 210));
    later(() => { pop(fx, 0, o.height, -1.15, 60); pop(fx, o.width, o.height, -1.99, 60); sfx.noise({ t: .2, vol: .25, f: 1700, to: 260 }); }, 760);
    later(() => { fx.confetti({ colors: CONF, shapes: ['dot', 'dot', 'strip'], size: [2.4, 4.6], n: 110, over: 2.6 }); }, 2000);
    later(() => { pop(fx, 0, o.height * .7, -.95, 40); pop(fx, o.width, o.height * .7, -2.19, 40); sfx.noise({ t: .2, vol: .18, f: 1700, to: 260 }); }, 2500);
  }
});
/* mix paper and ink while the phone is idle, so swiping to this card never stutters */
const idle = window.requestIdleCallback || (f => setTimeout(f, 60)), chores = [prep, ...Array.from({ length: NI }, (_, v) => () => { ink(v, 0); shine(v); })], next = () => { chores.shift()?.(); if (chores.length) idle(next, { timeout: 4000 }); }; setTimeout(() => idle(next, { timeout: 4000 }), 900);
})();
