/* Imbinn: an old television with a personality. The screen is the board, he does the acting. */
(() => {
const ID = 'sjonvarp', INK = '#24121b', q = `[data-t=${ID}]`;
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;

/* ---------- three frames of hand-made static, stacked in one little picture ---------- */
const STATIC = (() => { try { const c = document.createElement('canvas'), n = 26; c.width = n; c.height = n * 3; const x = c.getContext('2d'); let s = 9;
  const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let f = 0; f < 3; f++) { const band = 4 + f * 7; for (let y = 0; y < n; y++) for (let i = 0; i < n;) { const w = 1 + (R() * 3 | 0), v = R(), hot = Math.abs(y - band) < 2 ? .35 : 0, g = Math.min(255, (v * v * 1.15 + hot) * 255 | 0); x.fillStyle = `rgb(${g * .9 | 0},${g},${Math.min(255, g * 1.05 | 0)})`; x.fillRect(i, f * n + y, w, 1); i += w; } }
  return c.toDataURL(); } catch { return ''; } })();

/* ---------- parts of the mascot, shared by board, party and thumbnail ---------- */
const st = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* boot: ankle at 0,0, heel at -13,42, points right */
const boot = (c = '#d8392b', d = '#a92421') => `<path d="M-13 1 L14 1 C14 12 20 15 29 17 C39 19 44 26 43 35 L-15 35 C-17 24 -14 13 -13 1Z" fill="${c}" ${st()}/><path d="M-13 28 C-3 31 6 24 14 25 C24 26 30 30 42 29 L42 34 L-14 34Z" fill="${d}"/><path d="M29 17 C25 21 25 29 28 34" fill="none" ${st(2)}/><path d="M33 21 C37 22 39 25 40 28" stroke="#ffb59c" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M-18 34 H45 V37 Q45 43 39 43 H4 L2 39.500 H-4 L-6 43 H-13 Q-18 43 -18 37Z" fill="#f6e2b8" ${st()}/><path d="M1 8 L15 6 M2 14 L18 12 M6 20 L23 16" stroke="${INK}" stroke-width="5.500" stroke-linecap="round"/><path d="M1 8 L15 6 M2 14 L18 12 M6 20 L23 16" stroke="#fff3d6" stroke-width="2.800" stroke-linecap="round"/><path d="M7 7 C1 -3 -5 4 6 8 C14 -4 20 3 7 8" fill="none" stroke="#fff3d6" stroke-width="2.200" stroke-linecap="round"/><rect x="-16" y="-5" width="32" height="9" rx="4.500" fill="#f2a92f" ${st()}/>`;
const finger = l => `<path d="${l}" stroke="${INK}" stroke-width="12.500" stroke-linecap="round" fill="none"/>`, finger2 = l => `<path d="${l}" stroke="#fff6e4" stroke-width="7" stroke-linecap="round" fill="none"/>`;
/* open hand: wrist at 0,0, fingers up */
const F1 = 'M-5 -15 L-17 -20 M-5 -18 L-9 -32 M1 -18 L2 -35 M6 -17 L12 -30', cuff = `<rect x="-10" y="-5" width="20" height="8" rx="4" fill="#f2a92f" ${st(2.6)}/>`;
const hand = finger(F1) + `<circle cx="0" cy="-13" r="10.500" fill="#fff6e4" ${st(2.8)}/>` + finger2(F1) + `<path d="M-5 -10 Q0 -6 5 -10" fill="none" ${st(1.6)}/>` + cuff;
/* fist resting on the edge of the cabinet */
const F2 = 'M-8 -3 L-8 5 M0 -4 L0 7 M8 -3 L8 5', grip = finger(F2) + `<path d="M-13 -4 Q-12 -14 0 -14 Q12 -14 13 -4Z" fill="#fff6e4" ${st(2.8)}/>` + finger2(F2);
const hat = `<path d="M-22 0 Q0 7 22 0 L3 -50 Q0 -54 -3 -50Z" fill="#ff6fae" ${st()}/><path d="M-17 -12 Q0 -6 13 -21 L9 -31 Q-4 -20 -13 -22Z M-9 -34 Q0 -32 5 -41 L3 -50 Q0 -54 -3 -50Z" fill="#ffd23f"/><path d="M-22 0 Q0 7 22 0 L3 -50 Q0 -54 -3 -50Z" fill="none" ${st()}/><g fill="#fff3d6" ${st(2.4)}><path d="M0 -64 L3 -56 L11 -60 L7 -52 L14 -47 L5 -46 L3 -38 L-2 -45 L-10 -42 L-7 -50 L-14 -55 L-5 -56Z"/></g><path d="M-24 -1 Q-20 6 -16 2 Q-12 9 -8 4 Q-4 10 0 5 Q4 10 8 4 Q12 9 16 2 Q20 6 24 -1" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-24 -1 Q-20 6 -16 2 Q-12 9 -8 4 Q-4 10 0 5 Q4 10 8 4 Q12 9 16 2 Q20 6 24 -1" fill="none" stroke="#6fd6cb" stroke-width="3.400" stroke-linecap="round"/>`;
const rays = (n, a, b, c, w) => { let d = '', o = ''; for (let i = 0; i < n; i++) { const t = i / n * 6.283 + .2, r = i % 2 ? b : b * .72, x = Math.cos(t), y = Math.sin(t); d += `M${(x * a).toFixed(1)} ${(y * a).toFixed(1)}L${(x * r).toFixed(1)} ${(y * r).toFixed(1)}`; if (i % 2) o += `<circle cx="${(x * (r + 3)).toFixed(1)}" cy="${(y * (r + 3)).toFixed(1)}" r="${w * .62}"/>`; } return `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/><g fill="${c}">${o}</g>`; };
const sparkler = '<circle r="19" fill="#ffd23f" opacity=".22"/><circle r="11" fill="#ffe9a0" opacity=".35"/>' + rays(16, 5, 17, '#ffe88f', 2.1) + '<circle r="4.500" fill="#fffbe8"/>';
/* antenna rod from 0,0 to x,y, the sparkler sits on the end */
const rod = (x, y) => `<path d="M0 0L${x} ${y}" ${st(7)}/><path d="M0 0L${x} ${y}" stroke="#cfd8d6" stroke-width="3" stroke-linecap="round"/><path d="M0 0L${x * .5} ${y * .5}" stroke="#f3a72e" stroke-width="3.600" stroke-linecap="round"/><circle cx="${x * .52}" cy="${y * .52}" r="4" fill="#f6e2b8" ${st(2.2)}/><g transform="translate(${x} ${y})"><g class="sp">${sparkler}</g></g>`;
/* eyes: 120 x 62, they grow out of the cabinet */
const eyes = u => `<path d="M6 64 C6 18 20 -3 42 -2 C52 -1 57 3 60 6 C63 3 68 -1 78 -2 C100 -3 114 18 114 64Z" fill="#1c8b8a" ${st()}/><path d="M11.500 42 C12 26 17 14 25 8" fill="none" stroke="#6fd6cb" stroke-width="4" stroke-linecap="round"/>` + [38, 82].map((x, k) => `<clipPath id="${u}${k}"><ellipse cx="${x}" cy="38" rx="19.500" ry="21"/></clipPath><ellipse class="sc${k}" cx="${x}" cy="38" rx="19.500" ry="21" fill="#fffaf0"/><g clip-path="url(#${u}${k})"><g transform="translate(${x} 40)"><g class="pu"><ellipse rx="9.500" ry="11.500" fill="${INK}"/><circle cx="-3" cy="-5" r="3.600" fill="#fff"/><circle cx="3.500" cy="4" r="1.600" fill="#8fe3da"/></g></g><g class="ld"><rect x="${x - 24}" y="-48" width="48" height="70" fill="#f2a92f"/><path d="M${x - 24} 22 H${x + 24}" ${st(3)}/></g></g><ellipse cx="${x}" cy="38" rx="19.500" ry="21" fill="none" ${st()}/>`).join('') + `<g transform="translate(37 11)"><path class="br bl0" d="M-13 2 Q-1 -7 12 0" fill="none" ${st(5)}/></g><g transform="translate(83 11)"><path class="br br1" d="M-12 0 Q1 -7 13 2" fill="none" ${st(5)}/></g>`;
/* replacement mouths, 110 x 42 */
const mouth = `<g fill="#ff8d7a" opacity=".85"><ellipse cx="13" cy="19" rx="9" ry="6.500"/><ellipse cx="97" cy="19" rx="9" ry="6.500"/></g><g class="m mi"><path d="M31 13 Q55 33 79 13" fill="none" ${st(4)}/><path d="M27 15 Q30 11 34 11 M76 11 Q80 11 83 15" fill="none" ${st(3.4)}/></g><g class="m mg"><path d="M27 8 Q55 15 83 8 Q82 37 55 38 Q28 37 27 8Z" fill="#6d1424" ${st(3.4)}/><path d="M31 10.500 Q55 16.500 79 10.500 L78 17 Q55 22 32 17Z" fill="#fff8ea"/><path d="M39 32 Q46 25 55 27 Q65 25 71 32 Q64 36.500 55 36.500 Q45 36.500 39 32Z" fill="#ff6f86"/></g><g class="m ms"><path d="M36 28 Q44 13 55 17 Q66 13 74 28" fill="none" ${st(4)}/><path d="M47 33 Q55 30 63 33" fill="none" ${st(2.6)}/></g><g class="m mw"><path d="M33 6 Q55 0 77 6 Q83 24 70 35 Q55 42 40 35 Q27 24 33 6Z" fill="#6d1424" ${st(3.4)}/><path d="M36 8 Q55 3 74 8 L73 13 Q55 9 37 13Z" fill="#fff8ea"/><path d="M41 32 Q46 21 55 24 Q64 21 69 32 Q56 39 41 32Z" fill="#ff6f86"/></g>`;
const knob = `<circle cx="17" cy="19" r="14.500" fill="${INK}" opacity=".35"/><circle cx="17" cy="17" r="14" fill="#dfe6e2" ${st(2.6)}/><path d="M7 21 A11 11 0 0 1 17 6.500" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M27 14 A11 11 0 0 1 17 27.500" fill="none" stroke="#93a5a2" stroke-width="3" stroke-linecap="round"/><g transform="translate(17 17)"><g class="kn"><circle r="7.500" fill="#f2a92f" ${st(2.2)}/><path d="M0 0V-9.500" ${st(3.4)}/></g></g>`;
const crisp = (x, y, r, c = '#f5b83d') => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="cr"><ellipse rx="10" ry="6.500" fill="${c}" ${st(2.2)}/><path d="M-5 1 Q0 -4 6 -1" fill="none" stroke="#fbe08c" stroke-width="2.200" stroke-linecap="round"/></g></g>`;
const bowl = crisp(15, 15, -40) + crisp(30, 9, 12, '#eaa22c') + crisp(45, 13, 35) + crisp(22, 20, 20, '#eaa22c') + crisp(38, 20, -18) + `<path d="M3 23 H57 C56 38 47 46 30 46 C13 46 4 38 3 23Z" fill="#e8562f" ${st()}/><path d="M8 29 Q12 34 16 29 T24 29 T32 29 T40 29 T48 29 T54 29" fill="none" stroke="#ffd98a" stroke-width="3" stroke-linecap="round"/><path d="M63 31 H88 C88 41 84 46 75.500 46 C67 46 63 41 63 31Z" fill="#fff3d6" ${st()}/><path d="M64 31 Q69 25 75 29 Q81 23 87 31Z" fill="#c9e07a" ${st(2.4)}/><g transform="translate(80 23) rotate(-62)"><g class="cr"><ellipse rx="9" ry="6" fill="#f5b83d" ${st(2.2)}/></g></g>`;

/* ---------- test-card pictures: every square has its own channel ---------- */
const PAL = [['#ff7059', '#ffd23f', '#3fcdbd', '#fff3d6'], ['#ffbc2e', '#ff86bd', '#5ec8f2', '#fffbe8'], ['#3fc7b0', '#ffe066', '#ff8f63', '#fff3d6'], ['#ff86bd', '#ffd84d', '#6fd3f5', '#fff066'], ['#6cc5ff', '#ffe066', '#ff8fab', '#fff8dc'], ['#a9dd55', '#ff9fc6', '#ff8f63', '#fffbe8'], ['#ff9447', '#ffe27a', '#4fd0c0', '#fff6df'], ['#c9a2ff', '#7fdcf5', '#ff8fab', '#ffe873']];
const kOf = i => ((i / 5 | 0) * 3 + i % 5) % 8;
const vars = k => { const p = PAL[k % 8]; return `--a:${p[0]};--b:${p[1]};--c:${p[2]};--s:${p[3]}`; };
const FA = 'style="fill:var(--a)"', FB = 'style="fill:var(--b)"', FC = 'style="fill:var(--c)"';
const LAY = [
  () => [0, 1, 2, 3, 4, 5].map(j => `<rect x="${j * 16.7 - .2}" width="17.200" height="100" ${[FA, FB, FC][j % 3]}/>`).join('') + `<rect y="86" width="100" height="14" ${FB}/>` + [0, 2, 4].map(j => `<rect x="${j * 20}" y="86" width="20" height="14" ${FC}/>`).join(''),
  () => { let d = ''; for (let j = 0; j < 9; j++) { const a = j * .698, b = a + .349; d += `M50 50L${(50 + 90 * Math.cos(a)).toFixed(1)} ${(50 + 90 * Math.sin(a)).toFixed(1)}L${(50 + 90 * Math.cos(b)).toFixed(1)} ${(50 + 90 * Math.sin(b)).toFixed(1)}Z`; } return `<rect width="100" height="100" ${FA}/><path d="${d}" ${FB}/>`; },
  () => `<rect width="100" height="100" ${FC}/><circle cx="50" cy="50" r="62" ${FB}/><circle cx="50" cy="50" r="49" ${FA}/><circle cx="50" cy="50" r="36" ${FB}/>`,
  () => `<rect width="100" height="100" ${FA}/><rect y="30" width="100" height="13" ${FB}/><rect y="57" width="100" height="13" ${FB}/><g ${FC}><path d="M0 0H28A28 28 0 0 1 0 28ZM100 0V28A28 28 0 0 1 72 0ZM0 100V72A28 28 0 0 1 28 100ZM100 100H72A28 28 0 0 1 100 72Z"/></g>`];
const fat = (() => { let d = ''; const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 39 : 57, a = (i * 36 - 90) * Math.PI / 180; p.push([r * Math.cos(a), r * Math.sin(a)]); } for (let i = 0; i < 10; i++) { const a = p[i], b = p[(i + 1) % 10], z = p[(i + 9) % 10], m = i % 2 ? .1 : .24, f = (u, v, t) => `${(u[0] + (v[0] - u[0]) * t).toFixed(1)} ${(u[1] + (v[1] - u[1]) * t).toFixed(1)}`; d += `${i ? 'L' : 'M'}${f(a, z, m)}Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${f(a, b, m)}`; } return d + 'Z'; })();
const picture = i => `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${LAY[((i / 5 | 0) * 2 + i % 5) % 4]()}</svg>`;

/* ---------- the room ---------- */
const drop = 'M42 2 C62 20 80 30 80 52 C80 74 62 82 42 96 C22 82 4 74 4 52 C4 30 22 20 42 2Z';
const paperTile = uri(`<svg xmlns='http://www.w3.org/2000/svg' width='84' height='98' viewBox='0 0 84 98'><rect width='84' height='98' fill='#7d2418'/><g id='o'><path d='${drop}' fill='#a93a1c'/><path d='M42 16 C56 30 69 38 69 53 C69 68 56 75 42 84 C28 75 15 68 15 53 C15 38 28 30 42 16Z' fill='#d2651f'/><path d='M42 31 C51 41 58 46 58 55 C58 65 50 69 42 74 C34 69 26 65 26 55 C26 46 33 41 42 31Z' fill='#eda235'/><path d='M42 44 C47 50 50 53 50 57 C50 62 46 64 42 67 C38 64 34 62 34 57 C34 53 37 50 42 44Z' fill='#7d2418'/></g><g fill='#d2651f'><circle cx='0' cy='1' r='5'/><circle cx='84' cy='1' r='5'/><circle cx='0' cy='97' r='5'/><circle cx='84' cy='97' r='5'/></g></svg>`);
const woodTile = uri(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='64' viewBox='0 0 160 64'><rect width='160' height='64' fill='#4b2517'/><path d='M0 0H70V31H0Z M112 32H160V63H112Z' fill='#552b1a'/><path d='M72 0H160V31H72Z M0 32H40V63H0Z' fill='#45210f'/><g fill='none' stroke='#34180e' stroke-width='1.500'><path d='M0 .5H160M0 32H160M71 0V32M111 32V64M41 32V64'/><path d='M8 10Q30 6 62 11M10 20Q34 24 60 19M84 9Q110 14 150 8M80 22Q120 17 148 23M52 44Q74 39 100 45M50 55Q80 58 104 53M120 42Q136 46 154 41M4 47Q18 43 34 48' opacity='.55'/></g></svg>`);
const glass = uri(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><defs><radialGradient id='g' cy='.42' r='.75'><stop stop-color='#17505a'/><stop offset='1' stop-color='#061a20'/></radialGradient></defs><path d='M6 1.200Q50 -1 94 1.200Q99 1.800 99 6Q101 50 99 94Q99 98.200 94 98.800Q50 101 6 98.800Q1 98.200 1 94Q-1 50 1 6Q1 1.800 6 1.200Z' fill='url(%23g)' stroke='${INK}' stroke-width='6' vector-effect='non-scaling-stroke'/></svg>`).replace('url(%2523g)', "url('%23g')").replace(/url\('%23g'\)/, 'url(%23g)');
const bang = (x, y, r, c, w = 1.6) => `<g transform="translate(${x} ${y})">${rays(18, r * .28, r, c, w)}</g>`;
const houses = [[0, 26, 30, '#c9462f'], [28, 20, 26, '#e7b23c'], [52, 30, 24, '#2b7f8c'], [100, 24, 26, '#d9693a'], [124, 32, 24, '#8d3f5b'], [146, 22, 28, '#3f8f6b'], [172, 28, 30, '#c9462f']];
const windowArt = `<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="svsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0b1238"/><stop offset=".65" stop-color="#2b2468"/><stop offset="1" stop-color="#7b3a78"/></linearGradient></defs><rect y="-200" width="200" height="320" fill="#0b1238"/><rect width="200" height="120" fill="url(#svsky)"/><g fill="#fff3d6" opacity=".8">${[[14, 14], [38, 40], [66, 8], [92, 30], [118, 10], [150, 44], [184, 20], [172, 62], [24, 66], [104, 58]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r=".9"/>`).join('')}</g>${bang(40, 36, 24, '#ffd23f')}${bang(154, 28, 27, '#ff7eb6')}${bang(104, 52, 15, '#7fe0d4', 1.2)}<path d="M0 98 L30 80 L52 90 L88 70 L120 88 L150 74 L200 96 V120 H0Z" fill="#e8e4f2" opacity=".32"/><path d="M80 120 V104 L85 100 L88 84 L90 68 L92 84 L95 100 L100 104 V120Z" fill="#3a2f63"/>${houses.map(([x, h, w, c], k) => `<path d="M${x} 120V${120 - h}L${x + w / 2} ${110 - h}L${x + w} ${120 - h}V120Z" fill="${c}"/><path d="M${x - 1} ${121 - h}L${x + w / 2} ${109 - h}L${x + w + 1} ${121 - h}L${x + w / 2} ${113 - h}Z" fill="#f4f1fb"/><path d="M${x + 5} ${125 - h}h5v6h-5zM${x + w - 11} ${125 - h}h5v6h-5z" fill="${k % 3 ? '#ffe08a' : '#4a2340'}"/>`).join('')}</svg>`;
const curtain = `<svg viewBox="0 0 50 140" preserveAspectRatio="none"><path d="M0 0H50C48 40 40 74 14 100C10 116 14 130 16 140H0Z" fill="#e58e22"/><path d="M12 0C12 40 8 70 2 96M26 0C26 40 20 72 8 98M39 0C38 36 30 68 12 96" fill="none" stroke="#b55f14" stroke-width="3"/><path d="M4 100C6 116 6 130 6 140M11 102C10 118 12 130 12 140" fill="none" stroke="#b55f14" stroke-width="2"/><path d="M0 95Q10 96 16 92L18 100Q10 106 0 105Z" fill="#1c8b8a"/></svg>`;
const lamp = `<svg viewBox="0 0 80 120"><path d="M40 0V46" stroke="#3a1a14" stroke-width="2.500"/><circle cx="40" cy="80" r="34" fill="#ffe9b8"/><path d="M40 46A34 34 0 0 1 40 114A46 46 0 0 0 40 46Z" fill="#f7c877"/><path d="M14 58Q40 66 66 58M7 71Q40 80 73 71M6 84Q40 94 74 84M12 98Q40 107 68 98" fill="none" stroke="#dda052" stroke-width="1.500"/><rect x="32" y="43" width="16" height="5" rx="2" fill="#3a1a14"/></svg>`;

/* the title: fat letters pegged to a party string */
const LET = [...'SKAUPINGO'], LC = ['#ffd23f', '#fff3d6', '#ff86bd', '#fff3d6', '#5fd6c8', '#ffd23f', '#fff3d6', '#ff9447', '#fff3d6'];
const logo = `<span class="lg"><svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M-30 -14Q200 30 430 -14" fill="none" stroke="${INK}" stroke-width="5"/><path d="M-30 -14Q200 30 430 -14" fill="none" stroke="#f6e2b8" stroke-width="2.200"/></svg>${LET.map((c, i) => `<i style="color:${LC[i]};--y:${(.16 - (i - 4) ** 2 * .011).toFixed(3)}em;--z:${[-7, 5, -4, 3, -3, 5, -4, 4, -6][i]}deg">${c}</i>`).join('')}</span>`;
const legHose = 'M0 2 C-5 -14 5 -30 0 -90', armHose = 'M9 -20 C-12 34 40 50 52 6';
const wrap = (cls, w, h, s) => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" style="--w:${w};--h:${h}">${s}</svg>`;
const mascot = `<div class="legs">${wrap('leg l0', 60, 46, `<g transform="translate(43 1) scale(-1 1)"><path d="${legHose}" fill="none" stroke="${INK}" stroke-width="11"/><g class="bt">${boot()}</g></g>`)}${wrap('leg l1', 60, 46, `<g transform="translate(17 1)"><path d="${legHose}" fill="none" stroke="${INK}" stroke-width="11"/><g class="bt">${boot()}</g></g>`)}</div>
<div class="bd">${wrap('arm a0', 70, 50, `<path d="${armHose}" fill="none" stroke="${INK}" stroke-width="9.500" stroke-linecap="round"/>`)}${wrap('arm a1', 70, 50, `<g transform="translate(70 0) scale(-1 1)"><path d="${armHose}" fill="none" stroke="${INK}" stroke-width="9.500" stroke-linecap="round"/></g>`)}
<div class="up u0">${wrap('', 50, 96, `<g transform="translate(24 42) rotate(-8)"><path d="M0 0C-6 20 8 40 4 60" fill="none" stroke="${INK}" stroke-width="9.500"/>${hand}</g>`)}</div><div class="up u1">${wrap('', 50, 96, `<g transform="translate(26 42) rotate(8) scale(-1 1)"><path d="M0 0C-6 20 8 40 4 60" fill="none" stroke="${INK}" stroke-width="9.500"/>${hand}</g>`)}</div>
<div class="br0">${wrap('ant', 240, 74, `<g transform="translate(108 78)"><g class="aL">${rod(-87, -50)}</g></g><g transform="translate(132 78)"><g class="aR">${rod(87, -50)}</g></g>`)}${wrap('hat', 60, 74, `<g transform="translate(30 69) rotate(14) scale(.880)"><g class="ht">${hat}</g></g>`)}</div>
${wrap('bowl', 92, 48, bowl)}
<div class="cab"><div class="face"></div><div class="pan"><span class="gr"></span>${wrap('mo', 110, 42, mouth)}<span class="ks">${wrap('kb', 34, 35, knob)}<i></i></span></div></div>
<div class="br0 e0">${wrap('ey', 120, 62, eyes('svb'))}${wrap('ey bl', 120, 62, [38, 82].map(x => `<ellipse cx="${x}" cy="38" rx="19.500" ry="21" fill="#f2a92f" ${st()}/><path d="M${x - 18} 46 Q${x} 58 ${x + 18} 46" fill="none" ${st()}/>`).join(''))}</div>
${wrap('grip g0', 34, 28, `<g transform="translate(17 17)">${grip}</g>`)}${wrap('grip g1', 34, 28, `<g transform="translate(17 17)">${grip}</g>`)}</div>`;

/* ---------- party version: one rig, posed every frame ---------- */
const partySvg = `<svg class="pm" viewBox="0 0 400 400" style="${vars(3)}"><ellipse class="sh" cx="200" cy="378" rx="96" ry="9" fill="#2a0f1c" opacity=".45"/>
<g class="hl"><path fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/></g><g class="f0">${boot()}</g><g class="f1">${boot()}</g>
<g class="body"><g class="aL" transform="translate(-14 -158)">${rod(-62, -62)}</g><g class="aR" transform="translate(14 -158)">${rod(62, -62)}</g>
<rect x="-98" y="-160" width="196" height="160" rx="26" fill="#8a4a24" ${st(4)}/><path d="M-84 -6H84M-70 -2H70" stroke="#6b3417" stroke-width="2" stroke-linecap="round"/><rect x="-89" y="-152" width="178" height="143" rx="19" fill="#1c8b8a" ${st(3)}/><path d="M-78 -132 Q-76 -145 -62 -145" fill="none" stroke="#6fd6cb" stroke-width="4" stroke-linecap="round"/>
<path d="M-66 -140Q0 -145 66 -140Q76 -139 77 -130Q80 -97 77 -64Q76 -55 66 -54Q0 -49 -66 -54Q-76 -55 -77 -64Q-80 -97 -77 -130Q-76 -139 -66 -140Z" fill="#061a20" ${st(4)}/><clipPath id="svps"><path d="M-64 -135Q0 -140 64 -135Q71 -134 72 -128Q75 -97 72 -66Q71 -60 64 -59Q0 -54 -64 -59Q-71 -60 -72 -66Q-75 -97 -72 -128Q-71 -134 -64 -135Z"/></clipPath><g clip-path="url(#svps)"><g transform="translate(-76 -138) scale(1.520 .820)">${LAY[1]()}</g><g transform="translate(0 -97)"><path class="sr" d="${fat}" style="fill:var(--s)" ${st(2.4)}/></g><path d="M-80 -132H80M-80 -124H80M-80 -116H80M-80 -108H80M-80 -100H80M-80 -92H80M-80 -84H80M-80 -76H80M-80 -68H80M-80 -60H80" stroke="#000" stroke-width="2" opacity=".1"/><path d="M-62 -112Q-60 -128 -40 -130" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/></g>
<g transform="translate(-47 -52) scale(.860)" class="pmo" data-m="g">${mouth}</g><g transform="translate(56 -46) scale(.780)">${knob}</g><path d="M-80 -44V-18M-73 -44V-18M-66 -44V-18M-59 -44V-18" ${st(3)}/>
<g transform="translate(-63 -212)"><g class="ey">${eyes('svp')}</g></g><g class="hat" transform="translate(74 -158)">${hat}</g></g>
<g class="ar"><path fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/></g><g class="h0">${hand}</g><g class="h1">${hand}</g></svg>`;
const floorTiles = (() => { let o = ''; const C = ['#ff6fae', '#f2a92f', '#1fa39d', '#e8562f']; for (let r = 0; r < 4; r++) { const y0 = [0, 22, 52, 92][r], y1 = [22, 52, 92, 150][r], n = 8; for (let c = 0; c < n; c++) { const X = (u, y) => 200 + (u - n / 2) * (62 + y * .5); o += `<path class="t${(r * 3 + c * 5) % 4}" d="M${X(c, y0)} ${y0}L${X(c + 1, y0)} ${y0}L${X(c + 1, y1)} ${y1}L${X(c, y1)} ${y1}Z" fill="${C[(r + c * 3) % 4]}"/>`; } } return o; })();
const beams = (() => { let d = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, b = a + .224; d += `M500 500L${(500 + 720 * Math.cos(a)).toFixed(0)} ${(500 + 720 * Math.sin(a)).toFixed(0)}L${(500 + 720 * Math.cos(b)).toFixed(0)} ${(500 + 720 * Math.sin(b)).toFixed(0)}Z`; } return d; })();

/* ---------- acting on the board ---------- */
let S = null;
const REST = 'translate(0px,3px)', LID = 'translateY(2px)';
const to = (e, tr, o) => { const f = getComputedStyle(e).transform; e.style.transform = tr; SKP.spring(e, [{ transform: f === 'none' ? 'translate(0px,0px)' : f }, { transform: tr }], o); };
const mood = m => { if (!S || S.tv.dataset.m === m) return; S.tv.dataset.m = m; if (!SKP.calm) SKP.spring(S.$('.mo'), [{ transform: 'scale(1.18,.6)' }, { transform: 'none' }], { stiffness: 480, damping: 14 }); };
const later = (f, ms) => { const t = setTimeout(() => { S?.T.delete(t); if (S) f(); }, SKP.calm ? 60 : ms); S.T.add(t); return t; };
const brows = (l, r) => { to(S.$('.bl0'), l, { stiffness: 420, damping: 16 }); to(S.$('.br1'), r, { stiffness: 420, damping: 16 }); };
const lids = v => S.$$('.ld').forEach(e => to(e, `translateY(${v}px)`, { stiffness: 500, damping: 26 }));
const look = p => S.$$('.pu').forEach((e, k) => { if (!p) return to(e, REST, { stiffness: 260, damping: 24 }); const c = SKP.fx.at(S.$('.sc' + k)), x = p.x - c.x, y = p.y - c.y, d = Math.hypot(x, y) || 1; to(e, `translate(${(x / d * 9.5).toFixed(1)}px,${(y / d * 9).toFixed(1)}px)`, { stiffness: 640, damping: 27 }); });
const blink = () => S.$$('.ld').forEach(e => e.animate([{ transform: getComputedStyle(e).transform }, { transform: 'translateY(37px)', offset: .4 }, { transform: 'translateY(37px)', offset: .55 }, { transform: 'translateY(0px)' }], { duration: 190, easing: 'ease-in-out' }));
const jolt = (d, o = {}) => { SKP.spring(S.$('.ant .aL'), [{ transform: `rotate(${-d}deg)` }, { transform: 'none' }], { stiffness: 340, damping: 6.5, ...o }); SKP.spring(S.$('.ant .aR'), [{ transform: `rotate(${d}deg)` }, { transform: 'none' }], { stiffness: 390, damping: 6.5, ...o }); };
const tips = () => S.$$('.ant .sp').map(e => SKP.fx.at(e));
const crackle = (n, big) => { S.$$('.ant .sp').forEach((e, k) => SKP.spring(e, [{ transform: `scale(${big ? 2 : 1.6}) rotate(${k ? 50 : -50}deg)` }, { transform: 'none' }], { stiffness: 260, damping: 11 })); tips().forEach(p => SKP.fx.burst({ x: p.x, y: p.y, n, colors: ['#ffe27a', '#fffbe8', '#ffb61e'], shapes: ['line', 'star4', 'dot'], speed: big ? [90, 260] : [50, 130], size: [1.2, 2.6], gravity: 260, life: [.25, .6] })); };
const boots = b => SKP.spring(b, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-19deg)', offset: .3 }, { transform: 'rotate(0deg)' }], { stiffness: 420, damping: 17 });
const hop = h => S.$$('.cr').forEach((c, i) => SKP.spring(c, [{ transform: 'none' }, { transform: `translate(${(i % 3 - 1) * h * .25}px,${-h * (.6 + (i * 37 % 10) / 14)}px) rotate(${(i % 2 ? 1 : -1) * h * 4}deg)`, offset: .42 }, { transform: 'none' }], { stiffness: 170, damping: 17, delay: i * 14 }));
const settle = () => { look(); lids(2); brows('none', 'none'); mood(S.grid.querySelector('.c.w') ? 'g' : 'i'); };
/* everything that is body: cabinet, face and the squares on his screen move as one */
const body = (fr, o) => [S.bd, S.grid].map(e => o.duration ? e.animate(fr, o) : SKP.spring(e, fr, o));

function place() { if (!S) return; const g = S.grid, cs = getComputedStyle(S.board), n = v => parseFloat(cs.getPropertyValue(v)) || 0, sx = 14, tb = n('--tb'), zb = n('--zb'), w = g.offsetWidth, h = g.offsetHeight; if (!w) return;
  S.tv.style.cssText = `left:${g.offsetLeft - sx}px;top:${g.offsetTop - tb}px;width:${w + sx * 2}px;height:${h + tb + zb}px`;
  const o = `50% ${h + zb}px`; g.style.transformOrigin = o; const y = S.board.offsetTop + g.offsetTop, d = S.decor.style; d.setProperty('--fy', y + h + zb + n('--zl') + 'px'); d.setProperty('--wy', y - tb - 12 + 'px'); }

function react(b, i) {
  S.T.forEach(clearTimeout); S.T.clear(); const p = SKP.fx.at(b), right = i % 5 > 2 || (i % 5 === 2 && i % 2);
  look(p); if (!SKP.calm) blink(); S.kr = (S.kr || 0) + 45; to(S.$('.kn'), `rotate(${S.kr}deg)`, { stiffness: 700, damping: 18 });
  if (SKP.calm) { mood('g'); return later(settle, 900); }
  later(() => { jolt(15); crackle(5); mood('g'); lids(-2); brows('translateY(-5px) rotate(-5deg)', 'translateY(-5px) rotate(5deg)');
    SKP.spring(S.$('.ht'), [{ transform: 'translateY(-7px) rotate(9deg)' }, { transform: 'none' }], { stiffness: 380, damping: 9 }); hop(5);
    const bt = S.$(right ? '.l1 .bt' : '.l0 .bt'); boots(bt); later(() => boots(bt), 210); }, 95);
  later(settle, 1500);
}

SKP.theme({
  id: ID, name: 'Imbinn', bar: '#7d2418', fonts: 'family=Chango&family=Barlow+Semi+Condensed:wght@600;700',
  fit: { w: .87, h: .63 }, ratio: 1.18, ratioMin: .78,
  css: `
${q}{--bg:#7d2418;--ink:#fff3d6;--accent:#c42d22;--accent-ink:#fff8ea;--btn:#f5b233;--btn-ink:#2b1520;--alt:#f6e2b8;--alt-ink:#2b1520;--sheet:#fbeccb;--sheet-ink:#2b1520;--sheet-dim:#6d4a3c;--field:#fffaf0;--field-ink:#2b1520;--line:rgba(80,35,20,.2);--fd:Chango,system-ui;--ft:'Barlow Semi Condensed',system-ui;--r:16px;--gap:3px;--party:#e8762a;--party-ink:#fff8ea;--st:repeating-linear-gradient(180deg,#e8562f 0 4px,#f2a92f 4px 8px,#f6e2b8 8px 12px,#1c8b8a 12px 16px)}
${q} #decor{background:radial-gradient(120% 75% at 50% 42%,rgba(70,16,20,0) 30%,rgba(50,10,22,.62) 100%),${paperTile} 50% 0/62px auto,#7d2418;--wy:120px;--fy:600px}
${q} .win{position:absolute;left:15%;right:15%;top:-8px;height:var(--wy);border:solid #f6e2b8;border-width:0 7px 7px;box-shadow:0 0 0 2.500px ${INK},inset 0 0 0 2.500px ${INK},0 9px 0 -1px #3a140f}
${q} .win>svg{position:absolute;inset:0;width:100%;height:100%}
${q} .win::after{content:'';position:absolute;left:-19px;right:-19px;bottom:-15px;height:9px;background:#f6e2b8;border:2.500px solid ${INK};border-radius:3px}
${q} .cu{position:absolute;top:-6px;width:15%;height:calc(var(--wy) + 26px);left:9.500%;filter:none}
${q} .cu svg{width:100%;height:100%;display:block}
${q} .cu.r{left:auto;right:9.500%;transform:scaleX(-1)}
${q} .lamp{position:absolute;top:-54px;left:50%;width:74px;margin-left:-37px}
${q} .lamp svg{display:block;width:100%;position:relative}
${q} .lamp::before{content:'';position:absolute;left:50%;top:74px;width:260px;height:260px;margin:-130px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,130,.5),rgba(255,190,90,0))}
${q} .fl{position:absolute;left:0;right:0;top:calc(var(--fy) - 14px);bottom:0;background:linear-gradient(180deg,rgba(30,8,12,.5),rgba(30,8,12,.1) 60px,rgba(30,8,12,.45)),${woodTile} 50% 0/150px auto;border-top:3px solid ${INK}}
${q} .fl::before{content:'';position:absolute;left:0;right:0;top:-15px;height:12px;background:#f6e2b8;border-top:2.500px solid ${INK};box-shadow:inset 0 -4px 0 #d9b982}
${q} .fl svg{position:absolute;left:50%;top:1px;width:min(92%,440px);transform:translateX(-50%)}
${q} .pill{border:2.500px solid ${INK};box-shadow:0 3px 0 ${INK};min-height:42px}
${q} #tag{border:2.500px solid ${INK}}
${q} .logo{font-size:min(10.700vw,54px);line-height:1;margin:5px 0 4px;letter-spacing:0;pointer-events:none}
${q} .lg{position:relative;display:inline-block}
${q} .lg svg{position:absolute;left:-12%;width:124%;top:0;height:1.300em;overflow:visible}
${q} .lg i{font-style:normal;display:inline-block;position:relative;transform:translateY(var(--y)) rotate(var(--z));margin:0 -.008em;text-shadow:-2px -2px 0 ${INK},2px -2px 0 ${INK},-2px 2px 0 ${INK},2px 2px 0 ${INK},0 -2.500px 0 ${INK},-2.500px 0 0 ${INK},2.500px 0 0 ${INK},0 4px 0 ${INK},2px 5px 0 ${INK},-2px 5px 0 ${INK}}
${q} #board{--tb:14px;--zb:53px;--zl:36px;--zt:51px;--k:1;margin:0 calc(7px - var(--pad));padding:calc(var(--zt) + var(--tb)) 14px calc(var(--zb) + var(--zl))}
${q} .tv{position:absolute;z-index:-1;pointer-events:none}
${q} .tv *{position:absolute}
${q} .tv svg *{position:static}
${q} .tv svg{overflow:visible;width:calc(var(--w)*var(--k)*1px);height:calc(var(--h)*var(--k)*1px)}
${q} .bd,${q} .legs,${q} .br0{inset:0}
${q} .bd{transform-origin:50% 100%}
${q} .leg{bottom:calc(-1*var(--zl) - 2px)}
${q} .l0{right:58%}${q} .l1{left:58%}
${q} .bt{transform-origin:-13px 42px}
${q} .arm{top:calc(100% - 2px)}${q} .a0{left:4px}${q} .a1{right:4px}
${q} .grip{top:calc(100% - 13px*var(--k))}${q} .g0{left:calc(39px*var(--k))}${q} .g1{right:calc(39px*var(--k))}
${q} .up{bottom:calc(100% - 44px);transform:translateY(120px)}${q} .u0{left:0}${q} .u1{right:0}
${q} .up svg{position:static;display:block}
${q} .ant{left:50%;bottom:calc(100% - 4px);margin-left:calc(-120px*var(--k))}
${q} .hat{right:5%;bottom:calc(100% - 4px)}
${q} .bowl{left:7%;bottom:calc(100% - 2px)}
${q} .ey{left:50%;top:calc(var(--k)*-49px);margin-left:calc(-60px*var(--k))}
${q} .cab{inset:0;border-radius:32px 32px 28px 28px;border:3px solid ${INK};background:repeating-linear-gradient(91deg,rgba(60,24,10,.28) 0 1px,transparent 1px 7px,rgba(60,24,10,.18) 7px 9px,transparent 9px 16px),linear-gradient(180deg,#b06a33,#8a4a24 40%,#74391b);box-shadow:inset 0 2px 0 #d99354}
${q} .face{inset:4px 4px 7px;border-radius:26px 26px 22px 22px;background:linear-gradient(180deg,#23a09c,#1c8b8a 30%,#167473);border:2.500px solid ${INK};box-shadow:inset 0 2.500px 0 #6fd6cb,inset 0 -3px 0 #0f5b5c}
${q} .pan{left:10px;right:10px;bottom:10px;height:calc(var(--zb) - 20px)}
${q} .gr{left:12px;top:5px;bottom:4px;width:19%;background:repeating-linear-gradient(90deg,${INK} 0 3px,transparent 3px 8px);border-radius:4px}
${q} .mo{left:50%;top:50%;margin:calc(-17.200px*var(--k)) 0 0 calc(-45px*var(--k));transform-origin:50% 50%}${q} .tv .mo{width:calc(90px*var(--k));height:calc(34.400px*var(--k))}${q} .tv .kb{width:calc(30px*var(--k));height:calc(31px*var(--k))}
${q} .m{opacity:0}
${q} [data-m=i] .mi,${q} [data-m=g] .mg,${q} [data-m=s] .ms,${q} [data-m=w] .mw{opacity:1}
${q} .ks{right:8px;top:0;bottom:0;width:21%}
${q} .kb{right:0;top:50%;margin-top:calc(-15px*var(--k))}
${q} .ks i{left:0;top:50%;width:18px;height:18px;margin-top:-10px;border-radius:50%;background:#e8562f;border:2.500px solid ${INK};box-shadow:inset 2px 2px 0 #ffb08a}
${q} .kn,${q} .aL,${q} .aR,${q} .sp,${q} .ht,${q} .pu,${q} .cr{transform-origin:0 0}
${q} .br{transform-box:fill-box;transform-origin:50% 50%}
${q} .ld{transform:${LID}}${q} .pu{transform:${REST}}
${q} .tv .br0{animation:${ID}-br 5.200s ease-in-out infinite}
${q} .tv .bl{opacity:0;animation:${ID}-bl 6.400s linear infinite}
@keyframes ${ID}-br{50%{transform:translateY(-1.600px)}}
@keyframes ${ID}-bl{0%,96%,98.500%,100%{opacity:0}96.500%,98%{opacity:1}}
${q} .grid::before{content:'';position:absolute;inset:-7px -8px;background:${glass} 50%/100% 100%;z-index:-1}
${q} .grid{isolation:isolate}
${q} .grid::after{content:'';position:absolute;inset:-5px;border-radius:16px;pointer-events:none;z-index:3;background:radial-gradient(60% 34% at 22% 3%,rgba(255,255,255,.13),rgba(255,255,255,0)),repeating-linear-gradient(180deg,rgba(0,8,14,.11) 0 1px,transparent 1px 3px)}
${q} .c{color:#ecfff4}
${q} .c .bg,${q} .pic{border-radius:9px}
${q} .c .bg{background:radial-gradient(110% 90% at 50% 38%,#1e5f69,#0c333b 78%);box-shadow:inset 0 0 0 1px rgba(140,240,220,.18)}
${q} .c .txt{font-weight:700;letter-spacing:.002em;text-shadow:0 0 8px rgba(120,255,220,.4)}
${q} .c .hint{color:#8fe3da;opacity:1;font-weight:700;top:5.500%}${q} .c.h.has .txt{top:12%}
${q} .c.e .bg{background:linear-gradient(rgba(10,42,50,.8),rgba(10,42,50,.8)),url(${STATIC}) 0 0/100% 300%;image-rendering:pixelated}
${q} .c.e .hint{color:#d3f5ec;opacity:1}
${q} .c.sel .bg{outline-color:#ffd23f}
${q} .c .mk{z-index:0}
${q} .c.x{color:${INK}}
${q} .c.x .txt{text-shadow:none}
${q} .c.x .hint{visibility:hidden}${q} .c.x.h.has .txt{top:0}
${q} .mk>*,${q} .mk .in>*{position:absolute}
${q} .pic{inset:0;overflow:hidden;background:#0a1d22}
${q} .pic .rl{position:absolute;inset:0}
${q} .pic svg{display:block;width:100%;height:100%}
${q} .pic::after{content:'';position:absolute;inset:0;border-radius:9px;box-shadow:inset 0 0 0 1.500px rgba(255,255,255,.45),inset 0 -5px 9px rgba(60,10,40,.22)}
${q} .no{inset:0;overflow:hidden;border-radius:9px;opacity:0}
${q} .no i{position:absolute;left:0;top:0;width:100%;height:300%;background:url(${STATIC}) 0 0/100% 100%;image-rendering:pixelated}
${q} .ln{left:0;right:0;top:50%;height:4px;margin-top:-2px;border-radius:9px;background:#fff;box-shadow:0 0 10px 3px #9ff5e6;opacity:0}
${q} .mk .star{inset:0;overflow:visible;width:100%;height:100%}
${q} .c.w .bg{box-shadow:0 0 0 3px #ffd23f,0 0 14px 3px rgba(255,210,63,.75)}
${q} .c .ob{background:${INK};box-shadow:0 0 0 2px #fff3d6}
${q} #bar{padding-left:2px}
${q} #msg{font-size:17px;font-weight:700;text-shadow:0 1px 2px #1d0a08}
${q} #msg .num{font-size:22px}
${q} .btn{font-size:17px;border:3px solid ${INK};box-shadow:0 4px 0 ${INK},inset 0 2px 0 rgba(255,255,255,.4);margin-bottom:4px}
${q} #acts .btn{font-size:16px;padding:8px 16px}
${q} #acts .btn.hot{font-size:16.500px;padding:8px 14px}
${q} .panel{border:3px solid ${INK};border-radius:26px;box-shadow:0 6px 0 ${INK},0 18px 40px rgba(20,4,10,.5);padding-top:34px}
${q} .panel::before{content:'';position:absolute;left:0;right:0;top:0;height:16px;border-radius:22px 22px 0 0;background:var(--st)}
${q} .panel label{font-size:24px}
${q} input[type=text]{border-width:3px;border-color:${INK};font-weight:700}
${q} .sheet h2{font-size:24px}${q} .sheet .btn{font-size:16px;padding:8px}${q} .in:focus-visible{outline:none}
${q} .grab{background:var(--st) top/100% 16px no-repeat,var(--sheet);height:30px}
${q} .grab::after{top:20px;height:4px}
${q} .sheet.top .in{border-bottom:3px solid ${INK};box-shadow:0 5px 0 #e8562f,0 10px 0 #f2a92f,0 15px 0 #1c8b8a}
${q} .item,${q} #rows button,${q} #rl li{font-size:18px}
${q} #rows .n{font-size:19px}
${q} #wall button:nth-child(5n+1){font-size:19px}
${q} #cg .board{padding:16px 15px 24px;max-width:408px;border:3px solid ${INK};border-radius:30px;background:linear-gradient(180deg,#23a09c,#167473);box-shadow:inset 0 0 0 5px #a35f2d,inset 0 0 0 7.500px ${INK}}
${q} #toast{background:${INK};color:#fff3d6;border:2.500px solid #f2a92f}
${q} #pdecor{background:#c94f1e}
${q} .rayz{position:absolute;left:50%;top:38%;width:150vmax;height:150vmax;margin:-75vmax;animation:${ID}-ro 60s linear infinite}
@keyframes ${ID}-ro{to{transform:rotate(360deg)}}
${q} .pf{position:absolute;left:0;right:0;bottom:0;height:var(--pf,300px);background:#3b1226;border-top:4px solid ${INK};overflow:hidden}
${q} .pf svg{position:absolute;left:50%;top:0;height:150px;width:400px;margin-left:-200px;overflow:visible}
${q} .pf::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(59,18,38,0) 14px,rgba(59,18,38,.86) 84px,#3b1226 140px)}
${q} .pf .t0,${q} .pf .t1,${q} .pf .t2,${q} .pf .t3{animation:${ID}-ti 2.160s steps(1) 24}
${q} .pf .t1{animation-delay:-.540s}${q} .pf .t2{animation-delay:-1.080s}${q} .pf .t3{animation-delay:-1.620s}
@keyframes ${ID}-ti{0%{opacity:1}25%{opacity:.55}50%{opacity:.3}75%{opacity:.7}}
${q} .pm{position:absolute;left:0;right:0;margin:0 auto;width:100%;max-width:560px;overflow:visible}
${q} #party .in{justify-content:flex-start;gap:8px;padding:calc(14px + env(safe-area-inset-top)) 20px calc(16px + env(safe-area-inset-bottom))}
${q} #pt{font-size:min(17.500vw,96px);line-height:1;color:#ffd23f;-webkit-text-stroke:0;text-shadow:-3px -3px 0 ${INK},3px -3px 0 ${INK},-3px 3px 0 ${INK},3px 3px 0 ${INK},0 -4px 0 ${INK},-4px 0 0 ${INK},4px 0 0 ${INK},0 7px 0 ${INK},3px 8px 0 ${INK},-3px 8px 0 ${INK};z-index:2}
${q} #pw{margin-top:auto;font-size:min(7.600vw,36px);color:#fff3d6}
${q} #pl{grid-template-columns:1fr 1fr;gap:3px 14px;font-size:16px;line-height:1.200;color:#fff3d6}
${q} #pb{margin-top:6px}
${q} #party .btn{font-size:19px;min-height:58px}
@media (min-height:745px){${q} #board{--zb:61px;--zl:62px;--zt:68px;--k:1.180}${q} .logo{margin:8px 0 8px;font-size:min(11vw,58px)}${q} .cab{border-radius:36px 36px 32px 32px}}
@media (max-height:612px){${q} #board{--tb:13px;--zb:44px;--zl:24px;--zt:44px;--k:.840}${q} .arm,${q} .grip{display:none}}
@media (max-height:560px){${q} .logo{font-size:min(7.400vw,28px);margin:-37px 0 9px}${q} #styleb{padding:0}${q} #styleb span{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0}${q} .lamp{display:none}${q} .lg i{text-shadow:-1.500px -1.500px 0 ${INK},1.500px -1.500px 0 ${INK},-1.500px 1.500px 0 ${INK},1.500px 1.500px 0 ${INK},0 3px 0 ${INK},1.500px 3.500px 0 ${INK},-1.500px 3.500px 0 ${INK}}${q} #party .btn{min-height:50px}${q} #pl{font-size:14.500px}}
@media (prefers-reduced-motion:reduce){${q} .tv .br0,${q} .tv .bl,${q} .rayz,${q} .pf path{animation:none}}`,

  decor: `<div class="win">${windowArt}</div><div class="cu">${curtain}</div><div class="cu r">${curtain}</div><div class="lamp">${lamp}</div><div class="fl"><svg viewBox="0 0 400 34"><ellipse cx="200" cy="15" rx="196" ry="15" fill="#1d0a0c" opacity=".5"/><ellipse cx="200" cy="12" rx="196" ry="14" fill="#e8562f"/><ellipse cx="200" cy="12" rx="174" ry="11.500" fill="#f2a92f"/><ellipse cx="200" cy="12" rx="150" ry="9" fill="#f6e2b8"/><ellipse cx="200" cy="12" rx="124" ry="6.500" fill="#1c8b8a"/></svg></div>`,
  logo,
  partyDecor: `<svg class="rayz" viewBox="0 0 1000 1000"><path d="${beams}" fill="#f2a92f"/></svg><div class="pf"><svg viewBox="0 0 400 150">${floorTiles}</svg></div>${partySvg}`,
  thumb: `<svg viewBox="0 0 124 158"><rect width="124" height="158" fill="#7d2418"/>${[0, 1, 2, 3].map(x => [0, 1, 2].map(y => `<path transform="translate(${x * 36 - 14 + (y % 2) * 18} ${y * 40 - 8}) scale(.42)" d="${drop}" fill="#b5441d"/><path transform="translate(${x * 36 - 14 + (y % 2) * 18} ${y * 40 - 8}) scale(.42)" d="M42 31 C51 41 58 46 58 55 C58 65 50 69 42 74 C34 69 26 65 26 55 C26 46 33 41 42 31Z" fill="#eda235"/>`).join('')).join('')}<rect y="134" width="124" height="24" fill="#4b2517"/><rect y="130" width="124" height="5" fill="#f6e2b8"/><ellipse cx="62" cy="147" rx="56" ry="7" fill="#f2a92f"/><ellipse cx="62" cy="147" rx="42" ry="4.500" fill="#1c8b8a"/><g transform="translate(56 36) scale(.5)">${rod(-64, -48)}</g><g transform="translate(68 36) scale(.5)">${rod(64, -48)}</g><path d="M42 120V130M82 120V130" stroke="${INK}" stroke-width="6"/><g transform="translate(42 128) scale(-.5 .5)">${boot()}</g><g transform="translate(82 128) scale(.5)">${boot()}</g><rect x="11" y="35" width="102" height="88" rx="13" fill="#8a4a24" stroke="${INK}" stroke-width="2"/><rect x="15" y="39" width="94" height="79" rx="9.500" fill="#1c8b8a" stroke="${INK}" stroke-width="1.500"/><rect x="20" y="43" width="84" height="59" rx="6" fill="#082027" stroke="${INK}" stroke-width="1.500"/>${[...Array(25)].map((_, i) => { const x = 22.5 + i % 5 * 16, y = 45.5 + (i / 5 | 0) * 11, on = [1, 5, 8, 12, 16, 19, 23].includes(i), p = PAL[kOf(i)]; return `<rect x="${x}" y="${y}" width="15" height="10" rx="2" fill="${on ? p[0] : '#17505a'}"/>` + (on ? `<path transform="translate(${x + 7.5} ${y + 5}) scale(.1)" d="${fat}" fill="${p[3]}"/>` : ''); }).join('')}<g transform="translate(43 102) scale(.35)" data-m="g"><path d="M27 8 Q55 15 83 8 Q82 37 55 38 Q28 37 27 8Z" fill="#6d1424" ${st(4)}/><path d="M31 10.500 Q55 16.500 79 10.500 L78 17 Q55 22 32 17Z" fill="#fff8ea"/></g><g transform="translate(35 11) scale(.45)">${eyes('svt').replace(/<g class="ld">.*?<\/g>/g, '')}</g><g transform="translate(98 37) rotate(14) scale(.5)">${hat}</g></svg>`,

  mark: ({ i, r }) => `<span class="pic"><span class="rl" style="${vars(kOf(i))}">${picture(i)}</span></span><svg class="star" viewBox="-50 -50 100 100" preserveAspectRatio="none" style="${vars(kOf(i))}">${[1, 0].map(sh => `<path d="${fat}" transform="translate(${((r(1) - .5) * 8 + sh * 2).toFixed(1)} ${((r(2) - .5) * 6 + 2 + sh * 3.5).toFixed(1)}) rotate(${((r(0) - .5) * 44).toFixed(1)}) scale(${(.93 + r(3) * .1).toFixed(2)})" ${sh ? 'fill="#8a1f4a" opacity=".3"' : 'style="fill:var(--s)" stroke="#fff" stroke-width="2" stroke-linejoin="round"'}/>`).join('')}</svg><span class="no"><i></i></span><span class="ln"></span>`,

  stamp(b, { i, mk, fx, spring, sfx, calm }) {
    if (S) requestAnimationFrame(() => S && react(b, i)); const $ = s => mk.querySelector(s), txt = b.querySelector('.txt'), hint = b.querySelector('.hint');
    sfx.noise({ t: .025, vol: .3, f: 2600, type: 'highpass' }); sfx.tone({ f: 190, to: 95, t: .05, vol: .1, type: 'square' });
    sfx.noise({ t: .15, vol: .11, f: 2800, q: .7, type: 'bandpass', at: .09 }); sfx.tone({ f: 840, to: 1270, t: .07, vol: .06, type: 'triangle', at: .33 }); sfx.tone({ f: 1270, to: 1700, t: .1, vol: .06, type: 'triangle', at: .41 });
    if (calm) return;
    const pic = $('.pic'), k = kOf(i);
    // the tube warms up: a white line runs across
    $('.ln').animate([{ opacity: 1, transform: 'scale(.06,1)' }, { opacity: 1, transform: 'scale(1,1)', offset: .55 }, { opacity: 0, transform: 'scale(1,9)' }], { duration: 150, easing: 'cubic-bezier(.3,.7,.2,1)' });
    // contact: static, three frames, hard cuts
    $('.no').animate([{ opacity: 0, transform: 'scaleY(.05)' }, { opacity: 1, transform: 'scaleY(.05)', offset: .28 }, { opacity: 1, transform: 'none', offset: .4 }, { opacity: 1, transform: 'none', offset: .97 }, { opacity: 0, transform: 'none' }], { duration: 265 });
    $('.no i').animate([0, 1, 2, 1, 0].map(n => ({ transform: `translateY(${-33.333 * n}%)` + (n === 1 ? ' scaleX(-1)' : ''), easing: 'steps(1)' })), { duration: 265 });
    pic.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 85 });
    // the picture rolls through and locks
    spring($('.rl'), [{ transform: 'translateY(-150%)' }, { transform: 'none' }], { stiffness: 300, damping: 19, delay: 190 });
    [txt, hint].forEach(e => { e.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 230 }); spring(e, [{ transform: 'translateY(-55%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 330, damping: 19, delay: 230 }); });
    spring($('.star'), [{ transform: 'scale(0) rotate(-120deg)' }, { transform: 'none' }], { stiffness: 340, damping: 17, delay: 250 });
    setTimeout(() => { fx.shake(b, 3.5); }, 90);
    setTimeout(() => { if (!b.isConnected) return; const a = fx.at(b), c = PAL[k]; fx.burst({ x: a.x, y: a.y, n: 14, even: true, colors: [c[0], c[1], c[2], '#fffbe8'], shapes: ['star4', 'dot', 'strip'], speed: [170, 270], size: [2, 4.4], gravity: 340, drag: 3.4, life: [.35, .6] }); }, 290);
  },

  unmark(b, { i, mk, sfx, spring, calm }) {
    if (S) { const p = SKP.fx.at(b); S.T.forEach(clearTimeout); S.T.clear(); look(p); mood('s'); lids(13); brows('translateY(-1px) rotate(-20deg)', 'translateY(-1px) rotate(20deg)');
      if (!calm) { S.$$('.ant .aL,.ant .aR').forEach((e, k) => e.animate([{ transform: 'none' }, { transform: `rotate(${k ? 17 : -17}deg)`, offset: .25, easing: 'ease-in-out' }, { transform: `rotate(${k ? 15 : -15}deg)`, offset: .75 }, { transform: 'none' }], { duration: 1250, easing: 'cubic-bezier(.3,0,.2,1)' })); S.$('.ht').animate([{ transform: 'none' }, { transform: 'rotate(13deg)', offset: .3, easing: 'ease-in-out' }, { transform: 'rotate(12deg)', offset: .75 }, { transform: 'none' }], { duration: 1250, easing: 'cubic-bezier(.3,0,.2,1)' }); }
      later(settle, 1150); }
    sfx.tone({ f: 1500, to: 90, t: .2, vol: .07, type: 'triangle' }); sfx.noise({ t: .03, vol: .2, f: 1800, type: 'highpass' }); sfx.tone({ f: 420, to: 300, t: .16, vol: .05, type: 'triangle', at: .24 });
    if (calm) return Promise.resolve();
    const $ = s => mk.querySelector(s); spring(b.querySelector('.txt'), [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { stiffness: 340, damping: 22, delay: 190 });
    // squeezed to a line, then to a dot, then gone
    const f = [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.04,.03)', opacity: 1, offset: .42, easing: 'cubic-bezier(.5,0,.3,1)' }, { transform: 'scale(.03,.03)', opacity: 0 }];
    $('.pic').animate(f, { duration: 250, easing: 'cubic-bezier(.6,0,.6,1)', fill: 'forwards' }); $('.star').animate(f, { duration: 230, easing: 'cubic-bezier(.6,0,.6,1)', fill: 'forwards' });
    return $('.ln').animate([{ opacity: 0, transform: 'none' }, { opacity: 0, transform: 'none', offset: .26 }, { opacity: 1, transform: 'none', offset: .36 }, { opacity: 1, transform: 'scale(.09,1.500)', offset: .68 }, { opacity: 1, transform: 'scale(.07,1.200)', offset: .84 }, { opacity: 0, transform: 'scale(0,0)' }], { duration: 340 }).finished;
  },

  line(cells, { fx, spring, sfx, calm, wait }) {
    [523, 659, 784, 1047, 1319].forEach((f, k) => { sfx.tone({ f, to: f * 1.03, t: .2, vol: .09, type: 'triangle', at: k * .09 }); sfx.tone({ f: f / 2, t: .16, vol: .035, type: 'square', at: k * .09 }); }); sfx.tone({ f: 1320, to: 2100, t: .13, vol: .05, type: 'triangle', at: .56 });
    if (!S) return; const s = S; S.T.forEach(clearTimeout); S.T.clear(); mood('w'); lids(-3); look({ x: innerWidth / 2, y: innerHeight }); brows('translateY(-7px) rotate(-7deg)', 'translateY(-7px) rotate(7deg)');
    if (calm) return later(settle, 1500);
    // channel surfing on the four winners
    cells.forEach((c, k) => { spring(c, [{ transform: 'scale(1)' }, { transform: 'scale(1.17) rotate(' + (k % 2 ? 3 : -3) + 'deg)', offset: .3 }, { transform: 'none' }], { stiffness: 300, damping: 12, delay: 60 + k * 75 }); const home = PAL[kOf(+c.dataset.i)]; for (let n = 1; n <= 11; n++) later(() => { const p = n === 11 ? home : PAL[(kOf(+c.dataset.i) + n * 3 + k) % 8]; c.querySelectorAll('.rl,.star').forEach(e => ['a', 'b', 'c', 's'].forEach((v, j) => e.style.setProperty('--' + v, p[j]))); }, 60 + n * 125 + k * 30); });
    // two jumps: crouch, launch, hang, land; boots leave late and land first
    const J = [[0, 34], [760, 22]], T = 560, up = 'cubic-bezier(.2,.75,.45,1)', dn = 'cubic-bezier(.55,0,.85,.35)';
    J.forEach(([at, h], n) => { later(() => {
      const f = [{ transform: 'none', easing: 'cubic-bezier(.4,0,.3,1)' }, { transform: 'translateY(9px) scale(1.012,.985)', offset: .2, easing: up }, { transform: `translateY(${-h}px) scale(.988,1.012)`, offset: .52, easing: dn }, { transform: 'translateY(2px)', offset: .86 }, { transform: 'translateY(8px) scale(1.014,.984)' }]; body(f, { duration: T });
      later(() => { body([{ transform: 'translateY(8px) scale(1.014,.984)' }, { transform: 'none' }], { stiffness: 420, damping: 13 }); fx.shake(s.decor, 2.500); jolt(n ? 22 : 26); sfx.noise({ t: .12, vol: .16, f: 240 });
        S.$$('.leg').forEach(l => { const p = l.getBoundingClientRect(); fx.burst({ x: p.left + p.width / 2, y: p.bottom - 2, n: 5, colors: ['#f6e2b8', '#e9c48c'], shapes: ['dot'], speed: [40, 110], angle: -Math.PI / 2, arc: 2.900, size: [2, 4], gravity: 60, drag: 4, life: [.25, .45] }); }); }, T);
      S.$$('.leg').forEach((l, k) => { l.animate([{ transform: 'none' }, { transform: 'none', offset: .27, easing: up }, { transform: `translateY(${-h * .72}px)`, offset: .56, easing: dn }, { transform: 'none', offset: .84 }, { transform: 'none' }], { duration: T }); l.querySelector('.bt').animate([{ transform: 'none' }, { transform: 'none', offset: .27 }, { transform: 'rotate(32deg)', offset: .5 }, { transform: 'rotate(-12deg)', offset: .8 }, { transform: 'none' }], { duration: T, easing: 'ease-in-out' }); });
      spring(S.$('.ht'), [{ transform: 'none' }, { transform: `translateY(${-34 - h * .5}px) rotate(${n ? -40 : 55}deg)`, offset: .4 }, { transform: 'none' }], { stiffness: 120, damping: 13, delay: 150 }); hop(n ? 17 : 26);
      later(() => { crackle(20, true); sfx.noise({ t: .22, vol: .06, f: 5200, type: 'highpass' }); }, 230); }, at + (n ? 0 : 10)); });
    S.$$('.up').forEach((u, k) => { u.animate([{ transform: 'translateY(120px)' }, { transform: 'translateY(0)' }, { transform: 'translateY(0)' }], { duration: 10 }); const a = spring(u, [{ transform: 'translateY(120px)' }, { transform: 'translateY(0px)' }], { stiffness: 240, damping: 15, delay: 150 + k * 50, keep: true }); const v = u.firstElementChild; v.style.transformOrigin = '50% 100%'; v.animate([0, 13, -13, 13, -13, 13, 0].map(d => ({ transform: `rotate(${k ? -d : d}deg)` })), { duration: 1500, delay: 260, easing: 'ease-in-out' }); later(() => { a.cancel(); u.animate([{ transform: 'none' }, { transform: 'translateY(-6px)', offset: .3 }, { transform: 'translateY(120px)' }], { duration: 360, easing: 'cubic-bezier(.5,0,.7,.6)' }); }, 1900); });
    const lift = S.$$('.arm,.grip').map(e => e.animate([{ opacity: 1 }, { opacity: 0, offset: .05 }, { opacity: 0, offset: .95 }, { opacity: 1 }], { duration: 2150, delay: 120 }));
    [[.18, 0], [.82, .25], [.5, .5]].forEach(([x, d]) => fx.firework({ x: innerWidth * x, y: 66, size: .5, delay: d + .3, colors: ['#ffd23f', '#ff86bd', '#fffbe8'], quiet: true }));
    later(settle, 2500);
  },

  enter({ app, decor }) {
    const board = app.querySelector('#board'), grid = board.querySelector('.grid'), tv = document.createElement('div'); tv.className = 'tv'; tv.setAttribute('aria-hidden', 'true'); tv.dataset.m = grid.querySelector('.c.w') ? 'g' : 'i'; tv.innerHTML = mascot; board.prepend(tv);
    S = { tv, board, grid, decor, T: new Set(), $: s => tv.querySelector(s), $$: s => [...tv.querySelectorAll(s)], bd: tv.querySelector('.bd') };
    S.ro = new ResizeObserver(place); S.ro.observe(grid); S.ro.observe(board); place();
  },
  leave() { if (!S) return; S.T.forEach(clearTimeout); S.ro.disconnect(); S.tv.remove(); S.grid.getAnimations().forEach(a => a.cancel()); S.grid.style.transformOrigin = ''; S = null; },

  /* ---------- he dances. Poses are targets, springs do the in-betweens, so everything loose arrives late ---------- */
  party({ fx, sfx, root, decor, calm }) {
    const g = decor.querySelector('.pm'); if (!g) return; const $ = s => g.querySelector(s), $$ = s => [...g.querySelectorAll(s)];
    const pt = root.querySelector('#pt').getBoundingClientRect(), pw = root.querySelector('#pw'), y0 = root.querySelector('#pt').offsetTop + root.querySelector('#pt').offsetHeight, y1 = pw.offsetTop, H = root.clientHeight, room = y1 - y0 + 26, size = Math.min(room, root.clientWidth * 1.04, 520);
    g.style.top = y1 - size + 8 + 'px'; g.style.height = size + 'px'; decor.querySelector('.pf').style.height = H - y1 + size * .115 + 'px';
    const V = {}, K = { x: [190, 15], rot: [170, 11], sq: [420, 15], lx: [210, 14], ly: [210, 14], rx: [210, 14], ry: [210, 14], ax: [330, 27], ay: [330, 27], ar: [330, 22], bx: [330, 27], by: [330, 27], br: [330, 22], px: [420, 30], py: [420, 30], sr: [200, 9] }, D = { x: 0, rot: 0, sq: 1, lx: -128, ly: -34, rx: 128, ry: -34, ax: -44, ay: 0, ar: 0, bx: 44, by: 0, br: 0, px: 0, py: 3, sr: 0 };
    for (const k in K) V[k] = { p: D[k], v: 0, t: D[k] };
    let y = calm ? 0 : -430, vy = 0, air = !calm, aL = 0, vL = 0, aR = 0, vR = 0, ha = 0, vh = 0, hy = 0, hv = 0, blinkT = 1.4, lid = 6;
    const M = p => ({ ...p, x: -(p.x || 0), rot: -(p.rot || 0), lx: -(p.rx ?? 128), ly: p.ry ?? -34, rx: -(p.lx ?? -128), ry: p.ly ?? -34, ax: -(p.bx ?? 44), ay: p.by || 0, ar: p.br || 0, bx: -(p.ax ?? -44), by: p.ay || 0, br: p.ar || 0, px: -(p.px || 0) });
    const tw = { x: -26, rot: 8, sq: .87, lx: -134, ly: -104, rx: 78, ry: -8, bx: 54, by: -8, br: 26, px: -7, py: 0, m: 'g' }, mid = { sq: 1.08, lx: -132, ly: -58, rx: 132, ry: -58, m: 'g' };
    const wind = { x: -12, rot: -10, sq: .82, lx: -116, ly: -24, rx: -52, ry: -16, px: -5, py: 6, m: 'i' }, pnt = { x: 12, rot: 9, sq: 1.12, lx: -116, ly: -24, rx: 120, ry: -226, bx: 88, by: -16, br: -24, px: 8, py: -9, sr: 72, m: 'w' }, hold = { ...pnt, sq: .98, rot: 5, ry: -212 };
    const cr = { sq: .74, lx: -126, ly: 22, rx: 126, ry: 22, py: 7, m: 'i' }, jp = { sq: 1.2, lx: -142, ly: -218, rx: 142, ry: -218, ax: -84, ar: -18, bx: 84, br: -18, py: -9, m: 'w', jump: 1, sr: 72 }, fly = { ...jp, jump: 0 }, land = { sq: .8, lx: -146, ly: -60, rx: 146, ry: -60, ax: -54, bx: 54, py: 4, m: 'g' };
    const SEQ = [tw, mid, M(tw), mid, tw, mid, M(tw), mid, wind, pnt, hold, mid, M(wind), M(pnt), M(hold), mid, cr, jp, fly, land, cr, jp, fly, land];
    const pose = p => { for (const k in V) if (k !== 'sr') V[k].t = p[k] ?? D[k]; if (p.sr) V.sr.t += p.sr; $('.pmo').dataset.m = p.m || 'g'; if (p.jump) { vy = -490; air = true; sfx.tone({ f: 300, to: 620, t: .14, vol: .03, type: 'triangle' }); } };
    const at = e => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    const spark = n => $$('.sp').forEach(e => { const p = at(e); fx.burst({ x: p.x, y: p.y, n, colors: ['#ffe27a', '#fffbe8', '#ff86bd'], shapes: ['line', 'star4'], speed: [90, 260], size: [1.500, 3], gravity: 280, life: [.35, .7] }); });
    const hose = (e, x1, y1, x2, y2, L, bx, by) => { const d = Math.hypot(x2 - x1, y2 - y1), s = d < L ? Math.sqrt(L * L - d * d) * .62 : 0; e.setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2 + bx * s).toFixed(1)} ${((y1 + y2) / 2 + by * s).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`); };
    const arms = $$('.ar path'), legs = $$('.hl path'), pu = $$('.pu'), ld = $$('.ld');
    const draw = () => { const v = k => V[k].p, sq = Math.max(.62, Math.min(1.4, v('sq'))), sx = 1 / Math.sqrt(sq), a = v('rot') * Math.PI / 180, bx = 200 + v('x'), by = 270 + y + (1 - sq) * 46, W = (px, py) => { const X = px * sx, Y = py * sq; return [bx + X * Math.cos(a) - Y * Math.sin(a), by + X * Math.sin(a) + Y * Math.cos(a)]; };
      $('.body').setAttribute('transform', `translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${v('rot').toFixed(2)}) scale(${sx.toFixed(3)} ${sq.toFixed(3)})`);
      [['l', 0, -1], ['r', 1, 1]].forEach(([s, n, f]) => { const [x1, y1] = W(90 * f, -62), hx = 200 + v('x') + v(s + 'x'), hh = 270 + y + v(s + 'y'); hose(arms[n], x1, y1, hx, hh, 112, f * .75, .66); const raise = Math.max(0, Math.min(1, (-v(s + 'y') - 40) / 130)), ang = f * (150 - raise * 128); $('.h' + n).setAttribute('transform', `translate(${hx.toFixed(1)} ${hh.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${-f * 1.25} 1.25)`); });
      [['a', 0, -1], ['b', 1, 1]].forEach(([s, n, f]) => { const [x1, y1] = W(40 * f, -8), fx0 = 200 + v(s + 'x') + (air ? v('x') : 0), fy = 332 + v(s + 'y') + Math.min(0, y * .94); hose(legs[n], x1, y1, fx0, fy, 74, f * .9, 0); $('.f' + n).setAttribute('transform', `translate(${fx0.toFixed(1)} ${fy.toFixed(1)}) rotate(${(f * v(s + 'r')).toFixed(1)}) scale(${f} 1)`); });
      $('.aL').setAttribute('transform', `translate(-14 -158) rotate(${aL.toFixed(1)})`); $('.aR').setAttribute('transform', `translate(14 -158) rotate(${aR.toFixed(1)})`); $('.hat').setAttribute('transform', `translate(74 ${(-158 - hy).toFixed(1)}) rotate(${(14 + ha).toFixed(1)})`);
      pu.forEach(e => e.style.transform = `translate(${v('px').toFixed(1)}px,${v('py').toFixed(1)}px)`); ld.forEach(e => e.style.transform = `translateY(${lid}px)`); $('.sr').setAttribute('transform', `rotate(${v('sr').toFixed(1)}) scale(.62)`);
      const h = Math.max(.35, 1 + y / 260); $('.sh').setAttribute('transform', `translate(${200 * (1 - h) + v('x') * h} ${378 * (1 - h)}) scale(${h})`); };
        fx.confetti({ colors: ['#ffd23f', '#ff6fae', '#5fd6c8', '#fff3d6', '#e8562f'], n: 110, over: 2.200 });
    if (calm) { pose(fly); for (const k in V) V[k].p = V[k].t; draw(); return; }
    const W = innerWidth; [[.12, .3, .6], [.88, .24, .95], [.14, .16, 1.9], [.86, .14, 2.500]].forEach(([x, h, d], n) => fx.rocket({ x: W * x, y: H * .75, tx: W * x, ty: H * h, delay: d, power: .75, colors: [['#fff3d6', '#ffd23f'], ['#ffb3d4', '#ff6fae'], ['#b9f5ec', '#5fd6c8'], ['#fff3d6', '#ffd23f']][n] }));
    let last = performance.now(), t = 0, step = -1, start = 0, ch = 0; const BEAT = .27; pose({ sq: 1.15, lx: -150, ly: -200, rx: 150, ry: -200, ax: -60, bx: 60, py: 9, m: 'w' });
    const tick = nowT => { if (!root.open || !g.isConnected || t > 50) return; let dt = Math.min(.034, (nowT - last) / 1000); last = nowT; t += dt;
      const n = 4, h = dt / n; for (let i = 0; i < n; i++) { const ox = V.x.v, oy = vy; for (const k in V) { const s = V[k], [q1, q2] = K[k]; s.v += (q1 * (s.t - s.p) - q2 * s.v) * h; s.p += s.v * h; }
        if (air) { vy += 2150 * h; y += vy * h; if (y >= 0) { const hit = vy; y = 0; vy = 0; air = false; V.sq.v -= Math.min(9, hit / 95); V.sq.t = .84; vL -= hit * .55; vR += hit * .55; hv = hit * .34; vh += 160; sfx.noise({ t: .14, vol: Math.min(.22, hit / 4000), f: 210 }); [-50, 50].forEach(o => { const p = at($(o < 0 ? '.f0' : '.f1')); fx.burst({ x: p.x, y: p.y + 14, n: 7, colors: ['#f6e2b8', '#ffd98a'], shapes: ['dot'], angle: -Math.PI / 2, arc: 2.900, speed: [50, 150], size: [2, 4.500], gravity: 80, drag: 4, life: [.25, .5] }); }); if (!start) { start = t + .3; fx.shake(decor, 8); spark(12); } } }
        const axx = (V.x.v - ox) / h, ayy = (vy - oy) / h * (air ? 0 : 1); vL += (-260 * aL - 7 * vL - axx * .1 + V.sq.v * 90 - V.rot.v * 1.500) * h; aL += vL * h; vR += (-300 * aR - 7 * vR - axx * .1 - V.sq.v * 90 - V.rot.v * 1.500) * h; aR += vR * h; aL = Math.max(-48, Math.min(48, aL)); aR = Math.max(-48, Math.min(48, aR));
        vh += (-150 * ha - 8 * vh - axx * .08 - V.rot.v * 2) * h; ha += vh * h; ha = Math.max(-50, Math.min(50, ha)); hv -= 1500 * h; hy += hv * h; if (hy < 0) { hy = 0; hv = hv < -60 ? -hv * .35 : 0; } }
      blinkT -= dt; lid = blinkT < .1 ? 37 : 2; if (blinkT < 0) blinkT = 1.700 + Math.random();
      if (start && t > start) { const s = Math.floor((t - start) / BEAT); if (s !== step) { step = s; const k = s % SEQ.length; pose(SEQ[k]); if (SEQ[k].jump) { hv = 330; setTimeout(() => root.open && spark(12), 190); } if (k % 4 === 1) { ch++; const p = PAL[ch * 3 % 8]; ['a', 'b', 'c', 's'].forEach((v, j) => g.style.setProperty('--' + v, p[j])); } if (k === 16 && s < 60) fx.confetti({ colors: ['#ffd23f', '#ff6fae', '#5fd6c8', '#fff3d6'], n: 45 }); } }
      draw(); requestAnimationFrame(tick); };
    draw(); requestAnimationFrame(tick);
  }
});
})();
