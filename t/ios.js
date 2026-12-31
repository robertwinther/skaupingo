/* Stillingar: the bingo card as a system settings screen. Nothing here is random; that is the joke. */
(() => {
const { calm } = SKP, B = '#007aff', Gn = '#34c759', BG = '#f2f2f7', SEC = '#6c6c70', HL = '#c6c6c8';
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const p2 = n => String(n).padStart(2, '0');

/* ---------- the date is real: at midnight the calendar tile turns over ---------- */
const DAYS = ['sunnudagur', 'mánudagur', 'þriðjudagur', 'miðvikudagur', 'fimmtudagur', 'föstudagur', 'laugardagur'];
const MON = ['janúar', 'febrúar', 'mars', 'apríl', 'maí', 'júní', 'júlí', 'ágúst', 'september', 'október', 'nóvember', 'desember'];
const today = () => { const d = new Date(), m = d.getUTCMonth(), n = d.getUTCDate(); return { n, m, mon: MON[m].slice(0, 3) + (m === 4 ? '' : '.'), long: `${DAYS[d.getUTCDay()]} ${n}. ${MON[m]}`, eve: m === 11 && n === 31, ny: m === 0 && n === 1, h: d.getUTCHours(), min: d.getUTCMinutes() }; };

/* a continuous corner, 60 x 60 */
const SQ = 'M30 0C52 0 60 8 60 30S52 60 30 60 0 52 0 30 8 0 30 0Z';
const spokes = (cx, cy, r0, r1, n, cols, w) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 - Math.PI / 2, k = i % 2 ? .72 : 1; return `<path d="M${(cx + r0 * Math.cos(a)).toFixed(2)} ${(cy + r0 * Math.sin(a)).toFixed(2)}L${(cx + r1 * k * Math.cos(a)).toFixed(2)} ${(cy + r1 * k * Math.sin(a)).toFixed(2)}" stroke="${cols[i % cols.length]}" stroke-width="${w}" stroke-linecap="round"/>`; }).join('');
/* own app icon: a card square with four in a row, going up */
const icon = `<svg class="ic" viewBox="0 0 60 60" aria-hidden="true"><path d="${SQ}" fill="#ff3b30"/><g fill="#fff"><circle cx="15" cy="45" r="5"/><circle cx="25" cy="35" r="5"/><circle cx="35" cy="25" r="5"/><circle cx="45" cy="15" r="5"/><g opacity=".34">${[[15, 15], [25, 15], [35, 15], [15, 25], [25, 25], [45, 25], [15, 35], [35, 35], [45, 35], [25, 45], [35, 45], [45, 45]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g></g></svg>`;

const logo = () => { const t = today(); return `<span class="lt">Skaupingo</span><span class="cal"><span class="fw">${[[74, 25, 23, 20, '#ff9500', '#ff2d55'], [35, 37, 15, 14, B, '#5ac8fa'], [47, 9, 8, 10, '#af52de', '#af52de']].map(([x, y, r, n, a, b]) => `<svg viewBox="0 0 112 60" style="transform-origin:${x}px ${y}px">${spokes(x, y, r * .36, r, n, [a, b], 1.25)}</svg>`).join('')}</span><span class="ct"><i>${t.mon}</i><b>${t.n}</b></span></span>`; };

/* ---------- what sits around the table: section header, footer, two widgets on tall phones ---------- */
function around() {
  const t = today(), mins = Math.max(12, Math.min(599, ((t.ny ? 24 : 0) + t.h - 18) * 60 + t.min)), on = Math.min(7, Math.floor(mins / 60)), hs = [9, 13, 11, 15, 22, 24, 17, 12];
  const bars = hs.map((v, i) => { const x = 2 + i * 21; if (i > on) return `<path d="M${x} 24h14" stroke="#d1d1d6" stroke-width="1"/>`; const a = v * .5, b = v * .8; return `<path fill="#ff9500" d="M${x} ${25 - v}a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V24h-14z"/><path fill="#5ac8fa" d="M${x} ${24 - b}h14V24h-14z"/><path fill="${B}" d="M${x} ${24 - a}h14V24h-14z"/>`; }).join('');
  const h = mins / 60 | 0, name = t.ny ? 'nýársnótt' : t.eve ? 'gamlárskvöld' : 'kvöld';
  return `<span class="sh"><span>${t.ny ? 'Nýársnótt' : t.eve ? 'Gamlárskvöld' : 'Í kvöld'}</span><span class="lk"><svg viewBox="0 0 12 15"><path class="sk" d="M3 8V4.500a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.500"/><rect x="1" y="6.500" width="10" height="8" rx="1.800" fill="currentColor"/></svg><i class="a">Læst</i><i class="o">Ólæst</i></span></span>
<span class="sf">Skjátími er ótakmarkaður ${name === 'kvöld' ? 'í ' : 'á '}${name}.</span>
<span class="wg"><span class="w1"><i>Skjátími</i><b>${h ? h + ' klst. ' : ''}${mins % 60} mín.</b><svg viewBox="0 0 165 25" preserveAspectRatio="none">${bars}</svg></span><span class="w2"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="15" fill="#5856d6"/><path fill="#fff" d="M13 7.200a8 8 0 1 0 9.800 9.800A7.200 7.200 0 0 1 13 7.200Z"/></svg><b>Ekki trufla</b><i>${t.ny ? 'Til morguns' : 'Til miðnættis'}</i></span></span>`;
}

/* ---------- the switch: 51 x 31, knob 27, margin 2. One white layer, its two edges move on their own ---------- */
const ins = (u, l, r) => `inset(${(2 * u).toFixed(2)}px ${(r * u).toFixed(2)}px ${(2 * u).toFixed(2)}px ${(l * u).toFixed(2)}px round ${(13.5 * u).toFixed(2)}px)`;
const cins = (l, r) => `inset(calc(var(--u)*2) calc(var(--u)*${r}) calc(var(--u)*2) calc(var(--u)*${l}) round calc(var(--u)*13.5))`;
const OFF = [2, 22], OFFs = [2, 15], ONs = [15, 2], ON = [22, 2];
function flip(b, on, { spring, sfx }) {
  const q = s => b.querySelector('.bg ' + s), sw = q('.sw'), k = q('.k'), ks = q('.ks'), g = q('.g'), ws = q('.ws'), wv = q('.wv'); if (!sw) return;
  const R = sw.getBoundingClientRect(), C = b.getBoundingClientRect(), u = R.width / 51, from = getComputedStyle(k).clipPath;
  b._io?.forEach(a => a.cancel());
  const A = on ? OFFs : ONs, M = on ? ONs : OFFs, Z = on ? ON : OFF, run = [{ clipPath: from.startsWith('inset') ? from : ins(u, ...(on ? OFF : ON)) }, { clipPath: ins(u, ...A), offset: .14 }, { clipPath: ins(u, ...M), offset: .62 }, { clipPath: ins(u, ...Z) }], K = { stiffness: 270, damping: 22 };
  const kc = r => `circle(${(r * u).toFixed(1)}px at ${(on ? 26 : 15.5) * u}px ${15.5 * u}px)`;
  const x = R.left - C.left + R.width / 2, y = R.top - C.top + R.height / 2, far = Math.hypot(x, y) + 4, cc = r => `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
  const wash = on ? [{ clipPath: cc(0) }, { clipPath: cc(far) }] : [{ clipPath: cc(far) }, { clipPath: cc(0) }];
  b._io = [spring(k, run, K), spring(ks, run, K),
    spring(g, on ? [{ clipPath: kc(0) }, { clipPath: kc(40) }] : [{ clipPath: kc(40) }, { clipPath: kc(0) }], { stiffness: 260, damping: 32, delay: on ? 20 : 0 }),
    spring(ws, wash, { stiffness: on ? 130 : 240, damping: on ? 23 : 31, delay: on ? 80 : 0 }),
    spring(sw, [{ transform: 'none' }, { transform: `scale(${on ? 1.13 : .93})`, offset: .4 }, { transform: 'none' }], { stiffness: 210, damping: 17, delay: on ? 60 : 20 })];
  if (on && !calm) b._io.push(wv.animate([{ clipPath: cc(0), opacity: .55 }, { clipPath: cc(far * .8), opacity: .3, offset: .55 }, { clipPath: cc(far * 1.1), opacity: 0 }], { duration: 560, delay: 90, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' }));
  if (on) { sfx.noise({ t: .018, vol: .3, f: 3200, q: 1.2, type: 'bandpass' }); sfx.noise({ t: .03, vol: .34, f: 1900, q: 1.4, type: 'bandpass', at: .095 }); sfx.tone({ f: 1180, to: 760, t: .045, vol: .05, at: .095 }); }
  else { sfx.noise({ t: .03, vol: .28, f: 1300, q: 1.4, type: 'bandpass', at: .07 }); sfx.tone({ f: 620, to: 430, t: .045, vol: .045, at: .07 }); }
}

/* ---------- notification banner ---------- */
let nb = null, nt = 0;
function dismiss(now) { clearTimeout(nt); const n = nb; nb = null; if (!n) return; if (now || calm) return n.remove(); const y = getComputedStyle(n).transform; n.animate([{ transform: y }, { transform: 'translateY(-160%) scale(.94)' }], { duration: 260, easing: 'cubic-bezier(.4,0,.8,.5)', fill: 'forwards' }).finished.then(() => n.remove(), () => n.remove()); }
function banner(host, spring) {
  dismiss(true); const n = nb = document.createElement('div'); n.className = 'io-nb'; n.setAttribute('aria-hidden', 'true'); n.innerHTML = `${icon}<span><b>Bingó</b><i>Fjórir í röð</i></span><time>núna</time>`; host.append(n);
  let y0 = null, y = 0; const mv = v => { n.style.transform = `translateY(${v > 0 ? Math.sqrt(v) * 2.4 : v}px)`; };
  n.onpointerdown = e => { e.stopPropagation(); y0 = e.clientY; y = 0; clearTimeout(nt); n.getAnimations().forEach(a => a.cancel()); n.setPointerCapture(e.pointerId); }; n.onpointermove = e => { if (y0 != null) mv(y = e.clientY - y0); };
  n.onpointerup = n.onpointercancel = () => { if (y0 == null) return; y0 = null; if (y < 6) return dismiss(); const f = n.style.transform; n.style.transform = ''; spring(n, [{ transform: f }, { transform: 'none' }], { stiffness: 320, damping: 24 }); nt = setTimeout(dismiss, 1800); };
  spring(n, [{ transform: 'translateY(-170%) scale(.86)' }, { transform: 'none' }], { stiffness: 210, damping: 20 }); nt = setTimeout(dismiss, 4200);
}

/* ---------- the lock screen wallpaper is a firework that stays ---------- */
const SPEC = [[10, 132, 255], [94, 92, 230], [191, 90, 242], [255, 55, 95], [255, 159, 10], [255, 214, 10], [255, 55, 95], [191, 90, 242], [94, 92, 230], [10, 132, 255]];
const hue = f => { const p = (f % 1 + 1) % 1 * (SPEC.length - 1), i = p | 0, k = p - i; return SPEC[i].map((v, j) => Math.round(v + (SPEC[i + 1][j] - v) * k)).join(','); };
function show(root, cv, sfx) {
  const W = root.clientWidth || innerWidth, H = root.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, 2), x = cv.getContext('2d'), GA = Math.PI * (3 - Math.sqrt(5)); cv.width = W * d; cv.height = H * d;
  const burst = (t, bx, by, R, n, c, keep) => ({ t, keep, c, x: bx * W, y: by * H, R, s: Array.from({ length: n }, (_, i) => { const z = 1 - 2 * (i + .5) / n; return [i * GA, Math.sqrt(1 - z * z), z]; }) });
  const m = Math.min(W, 560), L = [burst(.25, .5, .5, Math.max(m * .74, H * .46), 320, null, 1), burst(.75, .2, .3, m * .3, 90, '255,214,10'), burst(1.15, .82, .24, m * .34, 100, '255,55,95'), burst(1.65, .3, .16, m * .26, 80, '255,255,255'), burst(2.15, .74, .42, m * .3, 90, '10,132,255')], END = 3.9;
  const paint = T => { x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.globalCompositeOperation = 'lighter';
    for (const b of L) { const a = T - b.t; if (a <= 0 || (!b.keep && a > 1.7)) continue; const e = 1 - Math.exp(-3.4 * a), q = 1 - Math.exp(-3.4 * Math.max(0, a - (b.keep ? .12 : .2))), al = b.keep ? 1 - .15 * Math.min(1, a / 2.5) : Math.min(1, (1.7 - a) / .8), dy = b.keep ? 0 : 34 * a * a;
      for (const [an, r, z] of b.s) { const c = Math.cos(an), s = Math.sin(an), h = b.R * r * e, l = b.keep ? Math.min(h * .985, b.R * r * q * .62) : b.R * r * q, X = b.x + c * h, Y = b.y + s * h + dy, U = b.x + c * l, V = b.y + s * l + dy * .7, col = b.c || hue((b.x + c * b.R * r) / W * .42 + (b.y + s * b.R * r) / H * .5), o = al * (.55 + .45 * z) * (b.keep ? Math.min(1, .3 + .7 * Math.max(0, Y / H - .16) / .16) : 1); if (o < .02) continue;
        const g = x.createLinearGradient(U, V, X, Y); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${o.toFixed(3)})`); x.strokeStyle = g; x.lineWidth = b.keep ? 1.1 + z * .5 : 1.3; x.beginPath(); x.moveTo(U, V); x.lineTo(X, Y); x.stroke(); x.fillStyle = `rgba(255,255,255,${(o * .9).toFixed(3)})`; x.beginPath(); x.arc(X, Y, b.keep ? 1.05 + z * .45 : 1.1, 0, 7); x.fill(); } } };
  if (calm) return paint(99);
  const t0 = performance.now(), go = () => { if (!root.open || !cv.isConnected) return; const T = (performance.now() - t0) / 1000; paint(Math.min(T, END + 9)); if (T < END) requestAnimationFrame(go); }; go();
  L.forEach((b, i) => { sfx.noise({ t: i ? .4 : .7, vol: i ? .07 : .13, f: i ? 620 : 300, to: 70, at: b.t }); });
}

/* ---------- glyphs for the settings rows, own drawings on 29 pt tiles ---------- */
const row = (bg, g) => uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29"><rect width="29" height="29" rx="6.800" fill="${bg}"/><g fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round">${g}</g></svg>`);
const G = {
  inv: row(B, '<path d="M14.500 17.500V6.500M10.700 10l3.800-3.600L18.300 10M9.500 14H8v8.500h13V14h-1.500"/>'),
  cheat: row('#ffcc00', '<path d="M11.800 18.800c-2-1.100-3.100-2.900-3.100-5a5.800 5.800 0 0 1 11.600 0c0 2.100-1.100 3.900-3.100 5zM12.300 22.300h4.400"/>'),
  rules: row('#8e8e93', '<path d="M8.500 9h.01M8.500 14.500h.01M8.500 20h.01M12.500 9h8M12.500 14.500h8M12.500 20h8"/>'),
  snd: row('#ff2d55', '<path d="M7 12.300v4.400h2.800l4 3.600V8.700l-4 3.600zM17.300 11.600a4.200 4.200 0 0 1 0 5.800M20 9a7.900 7.900 0 0 1 0 11"/>'),
  try: row('#5856d6', '<path d="M11 8.700v11.600l9.500-5.800z" fill="#fff"/>'),
  rank: row('#ff9500', '<path d="M7.500 21.500v-6h4.500v6M12 21.500v-13h5v13M17 21.500v-8h4.500v8"/>'),
  tv: row('#1c1c1e', '<rect x="6.500" y="8" width="16" height="10.500" rx="1.500"/><path d="M11 22h7"/>'),
  mug: row('#34c759', '<circle cx="14.500" cy="14.500" r="7.500"/><path d="M12 13h.01M17 13h.01M11.500 17c1.700 1.900 4.300 1.900 6 0"/>'),
  chev: uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 13"><path d="M1.200 1.200L6.500 6.500l-5.300 5.300" fill="none" stroke="#c4c4c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'),
  back: uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 21"><path d="M10.300 1.700L1.700 10.500l8.600 8.800" fill="none" stroke="${B}" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round"/></svg>`),
  more: uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="${B}" stroke-width="1.700"/><g fill="${B}"><circle cx="7.500" cy="12" r="1.400"/><circle cx="12" cy="12" r="1.400"/><circle cx="16.500" cy="12" r="1.400"/></g></svg>`)
};

const t = '[data-t=ios]', ph = (p, s) => `${t}[data-phase=${p}] ${s},${t} [data-phase=${p}] ${s}`;
const css = `
${t}{--bg:${BG};--ink:#000;--accent:${B};--accent-ink:#fff;--btn:${B};--btn-ink:#fff;--alt:#e3e3e9;--alt-ink:${B};--sheet:${BG};--sheet-ink:#000;--sheet-dim:${SEC};--field:#fff;--field-ink:#000;--line:${HL};--fd:-apple-system,system-ui,'Helvetica Neue',sans-serif;--ft:-apple-system,system-ui,'Helvetica Neue',sans-serif;--r:14px;--pad:16px;--gap:0px;--party:#05060f;--party-ink:#fff;--R:14px;--hp:24px;--fp:27px;--cell-weight:600}
${t} #app{-webkit-font-smoothing:antialiased}
/* navigation bar */
${t} .pill{background:none;color:${B};font-weight:400;font-size:17px;line-height:22px;letter-spacing:-.012em;border-radius:8px}
${t} .pill svg{display:none}
${t} #styleb{padding:0 12px 0 0;margin-left:-8px;gap:6px}
${t} #styleb::before{content:'';width:12px;height:21px;background:${G.back} center/contain no-repeat}
${t} #menub{padding:0;margin-right:-10px}
${t} #menub::before{content:'';width:25px;height:25px;background:${G.more} center/contain no-repeat}
${t} #tag{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:none;color:#000;font-weight:600;font-size:17px;line-height:22px;letter-spacing:-.012em;padding:0}
/* large title */
${t} .logo{display:flex;align-items:center;justify-content:space-between;text-align:left;font-weight:700;font-size:34px;line-height:41px;letter-spacing:.011em;margin:1px 0 9px}
${t} .cal{position:relative;width:44px;height:44px;margin-right:1px;flex:none}
${t} .ct{position:absolute;inset:0;border-radius:11px;background:#fff;box-shadow:0 .5px 1.500px rgba(0,0,0,.12),0 2px 8px rgba(0,0,0,.05);display:grid;align-content:center;justify-items:center;letter-spacing:0}
${t} .ct i{font:600 10.500px/11px var(--ft);color:#e0281e}
${t} .ct b{font:400 24px/25px var(--ft);letter-spacing:-.02em}
${t} .fw{position:absolute;width:112px;height:60px;right:46px;top:-9px;overflow:visible;fill:none}
${t} .fw svg{position:absolute;left:0;top:0;width:112px;height:60px;overflow:visible;animation:ios-fw 11s 1.200s infinite}${t} .fw svg:nth-child(2){animation-delay:1.750s}${t} .fw svg:nth-child(3){animation-delay:2.100s}
@keyframes ios-fw{0%{transform:scale(.06);opacity:0;animation-timing-function:cubic-bezier(.1,.75,.25,1)}1%{opacity:1}13%,88%{transform:none;opacity:1;animation-timing-function:ease-in}96%,to{transform:scale(1.14);opacity:0}}
/* the table */
${t} .board{padding:var(--hp) 0 var(--fp)}
${t} .sheet .board{padding:0}
${t} .grid::before{content:'';position:absolute;inset:0;border-radius:var(--R);background:#fff}
${t} .c{--u:calc(var(--cw,70px)*.0099);--px:calc(var(--cw,70px)*.09);transform:none!important;text-align:left}
${t} .c .bg{overflow:hidden}
${t} .c .bg>i,${t} .c .sw i{position:absolute;inset:0}
${t} .c[data-i="0"] .bg{border-top-left-radius:var(--R)}${t} .c[data-i="4"] .bg{border-top-right-radius:var(--R)}${t} .c[data-i="20"] .bg{border-bottom-left-radius:var(--R)}${t} .c[data-i="24"] .bg{border-bottom-right-radius:var(--R)}
${t} .c .hr{top:auto!important;border-bottom:.5px solid ${HL}}${t} .c[data-col="0"] .hr{left:var(--px)}${t} .c[data-row="4"] .hr{display:none}
${t} .c .vr{left:auto!important;border-right:.5px solid ${HL}}${t} .c[data-col="4"] .vr{display:none}
${t} .c .hi{background:#d1d1d6;opacity:0;transition:opacity .4s}
${ph('fill', '.c.pressing .hi')}{opacity:1;transition:none}
${t} .c .ws{background:#d9f5df;clip-path:circle(0px at 66% 82%)}${t} .c.x .ws{clip-path:circle(170% at 66% 82%)}
${t} .c .wv{background:${Gn};opacity:0}
${t} .c .wn{background:${Gn};clip-path:circle(0px at 66% 82%);transition:clip-path .2s}${t} .c.w .wn{clip-path:circle(170% at 66% 82%);transition:clip-path .45s .5s}
${t} .c .sw{inset:auto var(--px) calc(var(--px)*1.05) auto!important;width:calc(var(--u)*51);height:calc(var(--u)*31);border-radius:99px;background:#e3e3e6;transition:opacity .35s}
${t} .c .g{border-radius:99px;background:${Gn};clip-path:circle(0px at 30% 50%)}${t} .c.x .g{clip-path:circle(120% at 50% 50%)}
${t} .c .gd{border-radius:99px;background:#1d7f37;opacity:0;transition:opacity .2s}${t} .c.w .gd{opacity:1;transition:opacity .3s .55s}
${t} .c .k,${t} .c .ks{background:#fff;clip-path:${cins(...OFF)};transition:clip-path .22s cubic-bezier(.2,.8,.25,1)}
${t} .c .ks{background:rgba(0,0,0,.2);top:calc(var(--u)*1.700)!important;bottom:calc(var(--u)*-1.700)!important}
${t} .c.pressing .k,${t} .c.pressing .ks{clip-path:${cins(...OFFs)}}
${t} .c.x .k,${t} .c.x .ks{clip-path:${cins(...ON)}}
${t} .c.x.pressing .k,${t} .c.x.pressing .ks{clip-path:${cins(...ONs)}}
${t} .c.e .sw{opacity:0}
${ph('fill', '.c .sw')}{opacity:.5}${ph('wait', '.c .sw')}{opacity:.5}
${ph('fill', '.c.e .sw')}{opacity:0}
${t} .c .pl{display:none;inset:auto calc(var(--px)*1.200) calc(var(--px)*1.200) auto!important;width:calc(var(--cw,70px)*.2);height:calc(var(--cw,70px)*.2)}
${t} .c .pl::before,${t} .c .pl::after{content:'';position:absolute;border-radius:2px;background:#aeaeb2;left:0;right:0;top:calc(50% - .8px);height:1.600px}${t} .c .pl::after{transform:rotate(90deg)}
${t} .c.e .pl{display:block}
${t} .c .txt{inset:calc(var(--px)*1.050) 0 auto var(--px);display:block;text-align:left;letter-spacing:-.008em;font-size:min(var(--fs,12px),calc(var(--cw,70px)*.2))}
${t} .c.h .txt{top:calc(var(--px)*1.050 + var(--cw,70px)*.155)}
${t} .c .hint,${t} .c.e .hint{display:block;inset:calc(var(--px)*1.050) 0 auto var(--px);font-size:max(8.500px,calc(var(--cw,70px)*.126));font-weight:500;letter-spacing:0;line-height:1.050;color:${SEC};opacity:1}
${t} .c.e .hint{font-size:max(10px,calc(var(--cw,70px)*.168))}
${t} .c.w .hint{color:#0b3d18}
${t} .c.sel .bg{outline:0}${t} .c.sel .hi{opacity:1;background:#dcebff;box-shadow:inset 0 0 0 2px ${B};border-radius:inherit}
${t} .c .ob{background:#d70015;box-shadow:none;font:600 13px/20px var(--ft);height:20px;min-width:20px;text-align:center;right:-5px;top:-7px}
${t} .sheet .c{--u:calc(var(--cw,70px)*.0088)}${t} .sheet .c .hint{display:none}${t} .sheet .c.h .txt{top:calc(var(--px)*1.050)}
/* around the table */
${t} .ext{left:0;top:0;width:500%;height:500%;color:${SEC};font:400 13px/18px var(--ft)}
${t} .ext i{font-style:normal}${t} .sheet .ext{display:none}
${t} .sh{position:absolute;left:16px;right:16px;bottom:100%;padding-bottom:6px;display:flex;justify-content:space-between;text-transform:uppercase;letter-spacing:-.005em}
${t} .lk{display:flex;align-items:center;gap:5px;text-transform:none}${t} .lk svg{width:9.600px;height:12px;overflow:visible}
${t} .lk .sk{transition:transform .35s cubic-bezier(.3,1.7,.5,1)}
${t} .lk .o{display:none}${ph('fill', '.lk .o')}{display:inline}${ph('fill', '.lk .a')}{display:none}
${ph('fill', '.lk .sk')}{transform:translateY(-2.500px)}
${ph('join', '.lk')}{visibility:hidden}
${t} .sf{position:absolute;left:16px;right:0;top:100%;padding-top:7px;white-space:nowrap}
${t} .wg{display:none;position:absolute;left:0;right:0;top:100%;margin-top:16px;height:86px;grid-template-columns:1fr 1fr;gap:12px}
${t} .wg>span{position:relative;background:#fff;border-radius:var(--R);padding:10px 12px;color:#000}
${t} .wg i{display:block;font-size:13px;line-height:16px;color:${SEC}}${t} .wg b{display:block;font-size:17px;line-height:22px;font-weight:600;letter-spacing:-.012em;white-space:nowrap}
${t} .w1 svg{position:absolute;left:12px;right:12px;bottom:10px;width:calc(100% - 24px);height:25px}
${t} .w2 svg{position:absolute;left:12px;top:10px;width:28px;height:28px}${t} .w2 b{margin-top:29px}${t} .w2 i{line-height:15px}
/* tab bar */
${t} #bar{min-height:70px;padding-top:9px}
${t} #bar::before{content:'';position:absolute;z-index:-1;top:0;bottom:-60px;left:-50vw;right:-50vw;background:rgba(249,249,251,.94);box-shadow:0 -.5px 0 rgba(0,0,0,.28)}
${t} #msg{font-size:15px;line-height:20px;font-weight:400;letter-spacing:-.008em;color:${SEC};max-height:60px}
${t} #msg b{font-weight:600;color:#000}
${t} #msg .num{font-weight:600;font-size:22px;line-height:26px;color:#000;letter-spacing:.005em}
${t} .btn{font-weight:600;font-size:17px;letter-spacing:-.012em;line-height:22px;min-height:50px}
${t} #acts .btn{font-size:17px}
${t} #acts .btn.hot{font-size:17px;min-height:50px;padding:8px 24px}
${t} .btn.pressing{filter:brightness(.88)}
/* the name question is an alert */
${ph('join', '.board')}{z-index:4}${ph('join', '.grid')}{opacity:1}
${t} .panel{width:286px;gap:0;padding:20px 0 0;border-radius:14px;background:#f7f7f8;box-shadow:0 0 0 200vmax rgba(0,0,0,.24);overflow:visible}
${t} .panel label{font-size:17px;line-height:22px;font-weight:600;letter-spacing:-.012em}
${t} .panel input[type=text]{width:auto;margin:14px 16px 18px;min-height:44px;font-size:17px;border-radius:8px;box-shadow:inset 0 0 0 .5px #b9b9be}
${t} .panel .btn,${t} .panel .link{background:none;color:${B};min-height:48px;border-radius:0;box-shadow:0 -.5px 0 ${HL};font-size:17px;letter-spacing:-.012em;text-decoration:none}
${t} .panel .link{font-size:16px;font-weight:400}
${t} .panel>button.pressing{background:#dedee3;filter:none}
${t} #newroom p{padding:0 16px 18px;font-size:15px;line-height:20px}
/* fields and sheets */
${t} input[type=text]{border:0;font-weight:400;font-size:17px;letter-spacing:-.012em;border-radius:10px;min-height:50px;caret-color:${B};outline:0}
${t} input::placeholder{color:#6c6c70;opacity:.75;font-weight:400}
${t} dialog::backdrop{background:rgba(0,0,0,calc(var(--dim,.5)*.64))}
${t} .sheet .in{border-radius:12px 12px 0 0;padding-left:16px;padding-right:16px}
${t} .sheet.top .in{border-radius:0 0 12px 12px}
${t} .grab{border-radius:12px 12px 0 0;height:22px;margin:-10px -16px -6px}
${t} .grab::after{width:36px;margin-left:-18px;top:6px;background:#c4c4c7;opacity:1}
${t} .sheet h2{font-weight:600;font-size:17px;line-height:22px;letter-spacing:-.012em;text-align:center}
${t} .hd{display:grid;grid-template-columns:1fr;justify-items:center;gap:1px}${t} .hd span{font-size:12px;line-height:16px;font-weight:400}
${t} .sheet .btn.alt{background:#e3e3e9;color:${B}}
${t} #rows,${t} #rl{background:#fff;border-radius:10px;overflow:hidden}
${t} #rows button{min-height:52px;padding-right:32px;gap:0;border:0;font-weight:400;font-size:17px;line-height:22px;letter-spacing:-.012em;background:${G.chev} right 16px center/8px 13px no-repeat;position:relative}
${t} #rows li+li button::before,${t} #rl li+li::after{content:'';position:absolute;left:46px;right:0;top:0;height:.5px;background:${HL}}
${t} #rows .n{width:46px;font-size:17px;font-weight:600}
${t} #rows .v{font-size:17px}${t} #rows .b .v{font-size:15px;font-weight:600;padding:3px 11px}
${t} #rows button.pressing{background-color:#d1d1d6}
${t} #rl li{border:0;padding:11px 16px 11px 46px;font-size:16px;line-height:21px;letter-spacing:-.008em;font-weight:400}
${t} #rl li::before{left:0;width:46px;text-align:center;top:11px;font-size:16px;line-height:21px;font-weight:600;color:${SEC}}
${t} #ch,${t} #chp,${t} #share p{font-size:13px;line-height:18px;font-weight:400}
${t} #menu .in{gap:0}${t} #menu .grab{margin-bottom:8px}
${t} .item,${t} .item:last-child{position:relative;min-height:52px;font-size:17px;line-height:22px;font-weight:400;letter-spacing:-.012em;border:0;color:#000;padding:0 34px 0 60px;background:var(--gi) 16px center/29px 29px no-repeat,${G.chev} right 16px center/8px 13px no-repeat #fff}
${t} .item+.item::before{content:'';position:absolute;left:60px;right:0;top:0;height:.5px;background:${HL}}
${t} #m-inv{--gi:${G.inv}}${t} #m-cheat{--gi:${G.cheat}}${t} #m-rules{--gi:${G.rules}}${t} #m-snd{--gi:${G.snd};background-size:29px 29px,0 0}${t} #m-try{--gi:${G.try}}
${t} #m-rank{--gi:${G.rank};border-radius:10px 10px 0 0}${t} #m-tv{--gi:${G.tv}}${t} #m-mug{--gi:${G.mug}}${t} #m-try,${t} #m-snd:has(+[hidden]){border-radius:0 0 10px 10px}
${t} .item#m-quit{background:#fff;color:#d70015;text-align:center;padding:0;border-radius:10px;margin-top:20px}${t} #m-quit::before{display:none}
${t} .item.pressing,${t} .item#m-quit.pressing{background-color:#d1d1d6}
${t} #wall{gap:8px;justify-content:flex-start}
${t} #wall button,${t} #wall button:nth-child(5n+1),${t} #wall button:nth-child(7n+3){font:400 16px/20px var(--ft);letter-spacing:-.01em;min-height:38px;padding:0 14px;border-radius:99px;background:#fff}
${t} #wall button.used{text-decoration:none;opacity:1;background:#e3e3e9;color:#8a8a8f}
${t} #who{gap:0;background:#fff;border-radius:10px;overflow:hidden}${t} #who button{background:none;border-radius:0;font-size:17px;font-weight:400;color:${B};min-height:52px}${t} #who button+button{box-shadow:0 -.5px 0 ${HL}}
${t} .sc{font-size:13px;font-weight:400;letter-spacing:-.005em}${t} .sc[aria-pressed=true]{font-weight:600}
${t} #slist{margin:0 -16px;padding-left:16px;padding-right:16px}
${t} #qr{border-radius:14px}
${t} #toast{background:rgba(252,252,253,.86);-webkit-backdrop-filter:blur(24px) saturate(1.800);backdrop-filter:blur(24px) saturate(1.800);color:#000;font-size:15px;line-height:20px;font-weight:500;letter-spacing:-.01em;border-radius:22px;box-shadow:0 0 0 .5px rgba(0,0,0,.08),0 10px 34px rgba(0,0,0,.16)}
/* notification */
.io-nb{display:none}
${t} .io-nb{position:fixed;z-index:45;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top));max-width:420px;margin:0 auto;display:flex;align-items:center;gap:11px;padding:13px 16px 13px 13px;border-radius:26px;color:#000;background:rgba(246,246,248,.78);-webkit-backdrop-filter:blur(28px) saturate(1.900);backdrop-filter:blur(28px) saturate(1.900);box-shadow:0 0 0 .5px rgba(0,0,0,.09),0 12px 40px rgba(0,0,0,.2);touch-action:none;letter-spacing:-.01em}
${t} .io-nb .ic{width:40px;height:40px;flex:none}
${t} .io-nb span{flex:1;font-size:16px;line-height:20px}${t} .io-nb b,${t} .io-nb i{display:block;font-style:normal;font-weight:400}${t} .io-nb b{font-weight:600}
${t} .io-nb time{align-self:flex-start;font-size:13px;line-height:20px;color:#58585c}
/* lock screen */
${t} #pdecor{background:linear-gradient(#04050c,#0a0d24 55%,#05060f)}${t} #pdecor canvas{position:absolute;inset:0;width:100%;height:100%}
${t} #party .in{justify-content:flex-start;gap:0;padding:max(6.500vh,34px) 14px calc(22px + env(safe-area-inset-bottom))}
${t} #party .in::before{content:var(--dt,'fimmtudagur 31. desember');font-size:21px;line-height:26px;font-weight:600;letter-spacing:.002em;opacity:.94}
${t} #pt{transform:none!important;font-weight:600;font-size:min(25vw,126px);line-height:1;letter-spacing:-.025em;margin-top:.13em}
${t} #pw,${t} #pl{width:100%;max-width:400px;background:#262941;text-align:left}
${t} #pw{position:relative;z-index:1;margin-top:auto;font-size:17px;line-height:22px;font-weight:600;letter-spacing:-.012em;border-radius:24px 24px 0 0;padding:15px 64px 5px 64px;min-height:42px}
${t} #pw::before{content:'';position:absolute;left:14px;top:15px;width:38px;height:38px;background:${uri(icon.replace('<svg class="ic"', '<svg xmlns="http://www.w3.org/2000/svg"'))} center/contain no-repeat}
${t} #pw::after{content:'núna';position:absolute;right:18px;top:15px;font-size:13px;font-weight:400;opacity:.75}
${t} #pw:has(+#pl:empty){border-radius:24px;padding-top:23px;padding-bottom:23px}${t} #pw:has(+#pl:empty)::after{top:23px}
${t} #pl{gap:0;font-size:16px;line-height:22px;font-weight:400;letter-spacing:-.01em;border-radius:0 0 24px 24px;padding:0 18px 14px 64px}${t} #pl:empty{display:none}
${t} #pb{max-width:400px;margin-top:12px}
${t} #party .btn{background:rgba(255,255,255,.94);color:#000;font-size:17px;min-height:52px;border-radius:14px}
/* the large title folds into the bar on short screens, as it should */
@media (max-height:640px){${t}{--fp:25px}${t} .logo{margin:-1px 0 5px}}
@media (min-height:760px){${t}{--fp:112px}${t} .logo{margin:4px 0 12px}${t} .sf{display:none}${t} .wg{display:grid}}
@media (max-height:560px){${t}{--fp:9px;--hp:23px}${t} .sf{display:none}${t} .logo{display:block;text-align:center;font-size:17px;font-weight:600;line-height:36px;letter-spacing:-.012em;margin:-40px 0 2px;pointer-events:none}${t} .cal{display:none}${t} #bar{min-height:58px;padding-top:6px}${t} .btn{min-height:46px}}
@media (max-width:350px){${t} .fw svg+svg{display:none}}
@media (prefers-reduced-motion:reduce){${t} .fw svg{animation:none}${t} .c *{transition:none!important}}`;

/* ---------- picker poster ---------- */
const mini = (x, y, on) => `<rect x="${x}" y="${y}" width="23" height="14" rx="7" fill="${on ? Gn : '#e3e3e6'}"/><circle cx="${x + (on ? 16 : 7)}" cy="${y + 7}" r="6.100" fill="#fff"/>`;
const thumb = `<svg viewBox="0 0 124 158" font-family="-apple-system,system-ui,sans-serif"><rect width="124" height="158" fill="${BG}"/><path d="M14.500 12L10.500 16l4 4" fill="none" stroke="${B}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/><text x="9.500" y="39" font-size="17.500" font-weight="700" letter-spacing=".1">Skaupingo</text><rect x="9" y="48" width="106" height="100" rx="8" fill="#fff"/>${[['Trump', 1], ['Laufey', 1], ['Tenerife', 0], ['Sveppi', 1]].map(([n, o], i) => `<text x="17" y="${64.300 + i * 25}" font-size="10.500" letter-spacing="-.1">${n}</text>${mini(84.500, 53.500 + i * 25, o)}${i ? `<path d="M17 ${48 + i * 25}H115" stroke="${HL}" stroke-width=".5"/>` : ''}`).join('')}</svg>`;

SKP.theme({
  id: 'ios', name: 'Stillingar', bar: BG, ratio: 1.28, ratioMin: .9, fit: { w: .85, h: .42 }, css, thumb,
  get logo() { return logo(); },
  partyDecor: '<canvas></canvas>',
  cell(b, { i, row, col }) {
    b.dataset.row = row; b.dataset.col = col;
    b.firstElementChild.innerHTML = '<i class="ws"></i><i class="wv"></i><i class="wn"></i><i class="hi"></i><i class="hr"></i><i class="vr"></i><i class="pl"></i><i class="sw"><i class="g"></i><i class="gd"></i><i class="ks"></i><i class="k"></i></i>';
    if (!i) { const e = document.createElement('span'); e.className = 'ext'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = around(); b.append(e); }
    /* wrong passcode: a locked or empty square shakes its head */
    b.addEventListener('click', () => { const p = b.closest('[data-phase]')?.dataset.phase; if (!calm && (p === 'wait' || (p === 'play' && b.classList.contains('e')))) b.querySelectorAll('.txt,.hint,.sw,.pl').forEach(n => n.animate([0, -7, 6, -5, 3.500, -1.500, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420, easing: 'linear' })); });
  },
  mark: () => '<i hidden></i>', // the switch lives in the square itself and follows its state
  stamp: (b, ctx) => flip(b, 1, ctx),
  unmark(b, ctx) { flip(b, 0, ctx); return ctx.wait(330); },
  line(cells, { spring, sfx, board, wait }) {
    banner(board.closest('[data-t]') || document.body, spring);
    cells.forEach((c, k) => { const q = s => c.querySelector(s), d = 60 + k * 95, r = c.getBoundingClientRect(), far = Math.hypot(r.width, r.height), at = '66% 82%';
      spring(q('.wn'), [{ clipPath: `circle(0px at ${at})` }, { clipPath: `circle(${far}px at ${at})` }], { stiffness: 120, damping: 21, delay: d });
      for (const s of ['.txt', '.sw']) spring(q(s), [{ transform: 'none' }, { transform: 'scale(1.13)', offset: .4 }, { transform: 'none' }], { stiffness: 190, damping: 13, delay: d + 30 });
      if (!calm) wait(900 + k * 60).then(() => c.isConnected && q('.wn').animate([{ opacity: 1 }, { opacity: .45 }, { opacity: 1 }], { duration: 620, iterations: 2, easing: 'ease-in-out' }));
    });
    /* notification chime, timed to the banner landing */
    [[784, 0], [1175, .11], [988, .22], [1568, .36]].forEach(([f, at]) => { sfx.tone({ f, t: .42, vol: .1, at }); sfx.tone({ f: f * 3, t: .1, vol: .018, at }); sfx.noise({ t: .012, vol: .06, f: 3000, type: 'bandpass', at }); });
  },
  leave() { dismiss(true); },
  party({ spring, sfx, root, decor }) {
    dismiss(true); root.style.setProperty('--dt', `"${today().long}"`);
    const t = root.querySelector('#pt'), c = decor.querySelector('canvas');
    spring(t, [{ translate: '0 -34px', scale: '.9', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1 }], { stiffness: 170, damping: 19, delay: 140 });
    const l = root.querySelector('#pl'); if (l.firstChild) spring(l, [{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 300, damping: 18, delay: 340 });
    sfx.noise({ t: .025, vol: .35, f: 2100, q: 1.2, type: 'bandpass' }); sfx.noise({ t: .03, vol: .3, f: 1200, q: 1.2, type: 'bandpass', at: .07 });
    if (c) show(root, c, sfx);
  }
});
})();
