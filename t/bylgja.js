/* Kampavín: a New Year's dinner invitation, a little drunk. Four flat inks: cherry, red, blush, gold. */
(() => {
const LOGO = ["M143 44q-19 0-37-6-17-5-31-16-7 1-16 2-8 1-17 1-8 0-18-3-10-2-15-7-1 0-1-1 0-1 1-2 2 0 3 1 4 3 13 5 8 1 17 1 15 0 28-2-12-11-18-27-7-16-6-36-19-7-27-21-9-13-9-28 0-15 8-28 8-14 24-23 16-9 40-9 10 0 21 2 21-15 42-23 21-7 35-7 21 0 32 11 10 10 10 27 0 18-13 39-12 22-35 38-2 19-12 36-11 18-30 32-19 14-47 20 20 13 45 13 20 0 39-8 20-9 36-26 16-17 26-44 10-27 10-64 0-8 0-16-1-7-2-16-1-10-4-22-3-12-6-25-3-13-3-25 0-12 4-23 3-11 13-21 8-8 19-12 12-4 22-4 18 0 27 9 3 3 5 7 1 3 1 6 0 6-4 6-3 0-6-4-5-6-14-9-9-3-18-3-7 0-14 2-6 2-11 7-8 8-11 17-4 9-4 19 0 14 5 27 4 14 9 27 5 13 8 24 10 32 10 58 0 31-11 55-11 23-29 38-18 15-40 23-22 8-44 8zm31-122q20-16 32-35 11-19 11-35 0-13-9-22-9-9-28-9-13 0-32 7-18 6-37 21 30 8 46 28 16 21 17 45zm-128 25q1-8 3-18 6-26 20-45 13-20 30-33-5-1-9-1-3 0-7 0-21 0-36 8-15 8-22 20-8 13-8 27 0 12 7 24 7 11 22 18zm36 7q26 0 48-8 22-8 40-20 0-17-7-32-7-15-21-26-15-11-35-16-17 13-30 33-13 20-19 46-3 9-3 19 12 4 27 4zm-3 62q28-6 47-18 19-13 30-29 10-16 13-34-17 11-39 18-22 7-48 7-7 0-15-1-7-1-13-2 0 19 7 34 7 15 18 25z", "M374-6q3 0 6-2l0 8-46 0 0-8q4 2 7 2 3 0 5-2 2-2 2-5 0-3-1-6l-44-115-17 31 0 84q0 7 2 10 2 3 5 3 3 0 7-2l0 8-43 0 0-8q3 2 6 2 4 0 6-3 2-3 2-10l0-193q0-6-2-10-2-3-6-3-3 0-6 2l0-8 43 0 0 8q-4-2-7-2-3 0-5 3-2 4-2 10l0 101 54-101q2-4 2-6 0-3-1-5-2-2-5-2-2 0-5 2l0-8 38 0 0 8q-3-2-5-2-4 0-8 3-4 3-8 9l-35 61 50 133q2 7 5 10 2 3 6 3z", "M492-4q4 0 10-4l0 8-47 0 0-8q6 3 10 3 5 0 5-5 0-2-1-2l-17-89-41 0q-7 37-13 74l-1 8q-1 2-1 5 0 9 7 9 4 0 9-3l0 8-40 0 0-8q5 3 9 3 6 0 8-7 1-5 2-10l41-215 11 0 42 225q1 8 7 8zm-80-103l39 0-20-102z", "M523-74l0-138q0-6-2-10-2-3-6-3-3 0-6 2l0-8 7 0q10 1 15 1 5 0 14-1l7 0 0 8q-4-2-7-2-3 0-6 3-2 4-2 10l0 134q0 28 6 45 5 18 13 26 8 7 17 7 21 0 30-24 8-24 8-56l0-132q0-6-3-10-4-3-9-3-3 0-7 2l0-8 41 0 0 8q-4-2-7-2-4 0-7 3-3 4-3 10l0 134q0 23-5 42-5 19-14 31-10 11-25 11-12 0-23-8-11-7-18-25-8-18-8-47z", "M654-6q4 0 6-3 2-3 2-10l0-193q0-6-2-10-2-3-6-3-3 0-6 2l0-8 29 0-1 212q0 7 2 10 2 3 6 3 3 0 7-2l0 8-43 0 0-8q3 2 6 2zm38-92q17 0 26-17 10-17 10-42 0-16-5-33-5-16-13-27-9-11-21-11-5 0-7 1-2 0-5 2l0-6 15 0q13 0 25 8 12 8 20 25 7 16 7 39 0 18-6 33-7 16-18 25-11 9-24 9-6 0-10-2l0-5q2 1 6 1z", "M768-6q3 0 5-3 2-3 2-10l0-193q0-6-2-10-2-3-5-3-3 0-7 2l0-8 43 0 0 8q-3-2-6-2-4 0-6 3-2 4-2 10l0 193q0 7 2 10 2 3 6 3 3 0 6-2l0 8-43 0 0-8q4 2 7 2z", "M946-231l0 8q-4-2-7-2-5 0-8 3-3 4-3 10l0 218-4 0-85-214 0 189q0 6 3 10 4 3 9 3 4 0 8-2l0 8-42 0 0-8q4 2 7 2 5 0 8-3 2-4 2-10l0-193q0-6-2-10-3-3-8-3-3 0-7 2l0-8 30 0 77 188 0-169q0-6-4-10-3-3-8-3-4 0-7 2l0-8z", "M1063 89q-30 0-48-10-18-11-27-28-8-18-8-38-6-6-9-14-3-8-3-17 0-10 3-20 1-2 2-2 1 0 2 1 1 1 0 2-1 4-2 9-1 4-1 9 0 14 9 24 1-17 9-35 7-18 19-35 13-17 29-29-22-7-37-17-15-11-22-24-8-12-8-24 0-17 14-29 14-12 42-12 16 0 37 5 9 3 19 6 9 3 18 7 12-11 26-20 15-10 32-18 18-9 33-13 16-4 28-4 25 0 38 12 13 12 13 30 0 13-7 28-7 15-23 31-14 14-29 23-16 10-33 16 9 13 9 30 0 4 0 8-1 4-2 9 13-10 24-22 12-12 21-25 4-7 8-13 3-6 7-11 2-5 4-10 2-4 4-9 1-2 2-2 1 0 1 1 1 1 0 2l-1 2q19-25 35-39 17-14 33-14 4 0 8 1 0 1 0 1 0 3-1 2-3-1-6-1-10 0-22 10-12 10-24 28-13 17-25 40-12 23-23 49-12 28-29 54-16 27-37 48-21 22-46 34-26 13-56 13zm113-191q17-6 33-15 17-10 31-24 13-13 19-26 6-14 6-26 0-16-12-28-11-11-32-11-13 0-28 4-16 5-35 17-12 7-23 16-11 9-21 19 17 9 30 19 13 10 17 18 1 1 1 2 0 0 0 1 0 2-2 2-1 0-3-2-4-9-17-18-12-10-29-18-13 14-22 29-9 15-15 30 10-4 22-7 12-2 25-2 20 0 33 6 14 5 22 14zm-130 2q6-19 18-39 13-21 33-39-8-4-17-7-8-3-17-5-11-3-21-4-9-1-17-1-23 0-35 9-11 10-11 23 0 11 8 23 7 12 22 23 15 10 37 17zm64 9q15 0 30-2 15-2 29-6-7-9-19-14-12-5-29-5-14 0-26 3-12 3-23 8-2 3-3 6-1 3-1 6 10 2 21 3 11 1 21 1zm0 73q18 0 39-9 7-3 14-7 7-4 13-9 4-12 4-24 0-16-7-28-16 5-33 7-16 2-33 2-20 0-41-3-1 6-1 10-1 5-1 10 0 27 13 39 13 12 33 12zm-55 50q28 0 53-9 24-8 41-24 16-16 24-34-10 7-22 12-28 14-53 14-16 0-28-7-13-6-21-19-7-14-7-35 0-5 0-10 1-5 2-11-17 13-29 31-13 17-20 36-7 19-7 37 11 9 29 14 18 5 38 5zm8 54q19 0 35-8 17-8 31-21 15-13 28-29 12-17 23-35 11-17 20-35 9-17 17-31l2-3q-16 18-35 33-5 14-15 28-10 13-25 24-15 11-34 18-13 5-27 7-15 2-29 2-19 0-37-4-17-4-29-13 0 18 8 34 9 15 25 24 17 9 42 9z", "M1262-117q-1-27 5-54 7-28 20-47 14-19 35-19 22 0 36 18 14 18 20 46 6 27 6 56 0 34-6 62-7 28-21 45-13 16-33 16-19 0-33-16-14-17-22-45-7-28-7-62zm106 0q0-27-5-53-5-26-15-44-10-17-26-17-15 0-25 19-10 19-15 46-4 27-4 52 0 32 5 58 5 25 15 41 11 15 26 15 24 0 34-33 10-32 10-84z"];
const BINGO = 'M-80 149q-22 0-43-6-20-6-32-20-13-14-13-38 0-8 2-16 0-3 3-3 3 0 3 2 0 3 0 6 0 2 0 6 0 21 13 35 12 14 33 21 20 7 42 7 25 0 49-7 31-10 59-31 27-21 51-48-36-31-53-76-18-45-18-95 0-44 13-88 13-43 39-83 27-39 66-70 39-31 91-49 52-18 117-18 55 0 88 13 33 13 49 35 15 21 15 46 0 32-21 65-22 32-57 54 26 16 38 39 13 24 13 50 0 27-13 54-13 26-38 49-25 22-62 35-37 14-85 14-33 0-58-8-24-8-41-21-25 34-55 63 21 15 49 23 28 8 61 8 4 0 8 0 4 0 8 0 3 0 3 2 0 3-2 3-4 0-9 0-5 0-9 0-35 0-64-8-28-8-52-22-31 28-67 48-37 19-78 26-10 1-21 2-11 1-22 1zm174-100q14-17 27-36 13-18 25-37-7-13-11-27-3-14-3-28 0-31 15-59 14-28 38-40 0-1 1-1 2 0 2 2 1 2-1 3-22 12-36 38-14 26-14 55 0 13 3 26 3 13 10 25 20-32 37-64 17-32 31-57 37-67 71-115 34-49 66-76 32-27 61-27 9 0 15 2 2 1 2 3 0 3-3 3-5-2-10-2-19 0-41 18-22 18-44 50-23 32-45 73 7-4 16-6 9-2 20-2 21 0 39 3 18 3 33 9 27-23 45-54 17-32 17-62 0-23-12-41-12-19-37-31-26-11-69-11-62 0-111 18-50 17-87 48-37 31-63 70-25 39-37 82-13 44-13 86 0 47 16 90 15 42 47 72zm221-234q19 0 38-7 18-6 34-18-12-7-27-11-16-4-34-4-13 0-25 4-11 4-17 10l-6 12q0 6 9 10 9 4 28 4zm-48 212q39 0 69-14 31-14 51-36 21-23 32-50 11-26 11-53 0-21-8-40-7-20-22-34-19 10-40 15-22 5-45 5-18 0-27-4-10-3-13-8-8 15-16 32-8 16-15 33-15 33-32 65-18 31-39 60 16 13 39 21 23 8 55 8zM586-192q-8 0-13-5-5-5-5-12 0-9 6-15 6-6 15-6 7 0 12 5 5 5 5 13 0 8-6 14-6 6-14 6zm-58 195q-9 0-14-7-6-7-6-19 0-14 6-31 6-17 14-34 8-17 14-32 3-7 5-13 2-5 2-9 0-5-5-5-6 0-12 8-6 7-11 17-5 10-8 15-8 15-17 32-9 16-19 29 0 1-1 1-1 0-2-2-2-1-1-2 10-14 18-30 9-16 16-30 5-11 12-23 6-12 15-20 9-8 20-8 6 0 12 3 8 3 8 13 0 6-2 13-2 7-5 16-6 17-15 35-8 18-14 36-6 14-6 25 0 12 8 12 8 0 23-13 15-13 28-34 13-20 31-55 0-1 2-1 1 0 2 1 2 1 1 2-27 54-49 82-22 28-50 28zM713 3q-22 0-22-25 0-9 4-22 3-13 11-29 4-9 11-21 7-12 13-24 6-12 6-19 0-7-7-7-10 0-21 11-11 11-21 27-10 17-20 35-9 18-16 34-7 16-10 25-3 7-9 9-5 2-12 2-6 0-12 3 7-17 12-27 5-11 10-22 5-10 12-28 4-10 10-22 5-12 9-24 4-12 4-18 0-8-6-8-6 0-12 8-6 7-11 17-5 10-8 15-8 15-16 30-8 15-18 28l0 0q-2 0-4-1-1-1-1-1 9-15 17-29 8-14 15-28 6-11 12-23 7-12 16-20 9-9 20-9 5 0 12 3 7 3 7 14 0 6-2 14-2 8-5 19 13-19 28-33 15-14 28-14 20 0 20 19 0 11-7 28-2 5-8 18-5 12-11 27-5 15-9 28-4 14-4 22 0 10 5 10 4 0 10-4 6-3 14-11 15-13 29-34 13-21 31-56 0-1 1-1 2 0 3 2 2 1 1 2-19 37-34 61-16 24-31 36-15 13-34 13zM738 208q-8 0-13-5-5-6-5-17 0-9 4-21 4-12 12-27 11-18 25-38 14-20 29-38 16-17 30-30 14-13 23-18 2-5 6-17 4-11 8-24 5-13 8-21 3-9 3-9-7 13-16 27-10 13-20 23-10 10-22 10-18 0-25-11-6-10-6-24 0-15 5-31 5-17 10-27 17-35 47-53 29-19 61-19 4 0 9 0 4 0 8 1 11 2 11 3 0 1-8 2-7 1-11 1-25 0-45 14-20 13-35 34-14 21-21 42-8 22-8 37 0 10 4 17 3 6 10 6 7 0 17-10 9-10 18-24 9-15 16-28 7-14 11-21l22-47q9-2 20-5 11-4 19-7-8 9-18 26-10 16-17 32-8 18-14 33-5 15-10 29-5 14-11 31 25-15 40-31 15-15 26-33 11-19 23-42 1-1 3-1 2 0 3 1 1 1 0 3-14 26-27 45-12 20-28 35-17 16-43 32-9 23-21 53-12 29-26 56-14 28-29 49-13 18-27 28-14 9-25 9zm2-7q6 0 16-10 9-9 21-30 10-17 20-39 11-21 19-41 9-20 15-35 7-15 9-21-11 7-24 20-13 13-27 29-13 17-25 35-12 18-20 35-7 13-10 24-2 11-2 18 0 15 8 15zM967 3q-17 0-23-10-7-10-7-24 0-15 5-32 5-17 10-27 14-33 35-51 22-19 39-19 16 0 21 9 5 9 5 22 0 14-4 28-4 15-10 26-6 13-13 24-6 11-14 21 5 4 12 4 10 0 20-10 11-10 20-24 9-15 16-28 7-14 10-21 1-1 2-1 2 0 3 2 1 1 0 3-9 18-21 40-12 22-27 36-7 6-12 8-6 3-11 3-8 0-15-7-10 13-21 20-10 8-20 8zm6-8q6 0 14-7 8-7 16-19 0 0-3-5-3-5-3-15 0-5 1-10 0-5 2-10 4-10 9-15 6-5 11-5 4 0 7 4 3 5 2 13 7-16 12-31 4-16 4-27 0-9-3-14-4-6-12-6-7 0-17 9-9 9-19 24-9 15-17 32-8 17-13 34-5 16-5 28 0 9 3 14 4 6 11 6zm40-193q-5 0-5-2 0-1 6-5 6-5 14-10 7-5 10-8 9-6 18-12 8-6 12-6 3 0 6 3 3 2 3 6 0 3-8 8-9 6-21 12-12 6-22 10-9 4-13 4zM1133-79l0-1q0-3 5-16 5-13 13-32 9-19 18-40 10-21 19-41 10-20 17-35 7-14 9-20 6-14 13-19 6-6 11-6 4 0 7 4 3 4 3 10 0 4-1 7-1 4-3 7-4 7-13 23-9 16-21 38-11 21-24 42-9 16-17 31-8 15-16 26-7 11-13 17-5 7-7 5zm-29 85q-7 0-12-4-5-4-5-11 0-11 7-16 7-6 14-6 6 0 12 4 5 5 5 12 0 3-1 5-2 8-8 12-6 4-12 4z';
const STR = [[14,[108,-91,98,-90,86,-79,74,-60,62,-38,50,-17,37,3,22,20,8,30,-12,36.5,-30,34,-40,27,-42,16]],[14,[62,26,44,25,27,17,12,0,6,-28,14,-62,32,-86,60,-102,86,-105,108,-99,119,-82,112,-64,100,-52,86,-46,72,-47,69,-51,74,-56,86,-57,100,-52,111,-40,112,-26,104,-8,88,3,66,7,46,1,35,-14,34,-24,38,-36,48,-45]],[11,[117,-10,128,-28,134,-37,140,-38,140,-32,133,-16,129,-5,133,0,142,-5,150,-16,158,-30,162,-36,168,-38,169,-32,162,-16,153,2]],[11,[158,-8,170,-27,180,-37,186,-37,185,-28,177,-12,176,-2,180,0,188,-6,198,-20]],[12,[233,-39.5,218,-39,206,-30,198,-14,198,-2,203,0,212,-9,222,-26,231,-38,224,-24,214,0,203,26,192,46,184,51,180,46,185,34,198,16,210,5,222,-2,232,-12,240,-26]],[12,[258,-39,246,-30,238,-14,237,-3,242,0,250,-6,259,-22,261,-36,257,-39,254,-24,253,-16,253,-9,257,-5,264,-11,274,-29]],[13,[142,-53,152,-53]],[12,[251,-49,271,-60]],[12,[313,-73,284,-19]],[13,[270,-3,281,-3]]];
const n1 = v => Math.round(v * 10) / 10, TAU = Math.PI * 2;
/* smooth curve through points [[x,y],...] */
const cr = p => { let d = `M${n1(p[0][0])} ${n1(p[0][1])}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i ? i - 1 : 0], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; d += 'C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(n1).join(' '); } return d; };
const pairs = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
const DK = '#8a0f26', RD = '#c4122f', BL = '#f6d3cd', PA = '#fbe7e2', AU = '#f0ca7b';
let asp = 1.09, uid = 0;
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const NS = 'http://www.w3.org/2000/svg';
const svg = (h, a = '') => `<svg xmlns="${NS}" ${a}>${h}</svg>`;

/* ---------- line engravings, one ink. Each stands on y=0 and is centred on x=0 ---------- */
const G = (l, w, h) => `<g fill="none" stroke="${l}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${h}</g>`;
/* half width of a shape at height y, from a small table [y,w,...] */
const at = (t, y) => { for (let i = 2; i < t.length; i += 2) if (y <= t[i]) return t[i - 1] + (t[i + 1] - t[i - 1]) * (y - t[i - 2]) / (t[i] - t[i - 2]); return t[t.length - 1]; };
/* shading lines that follow the round of the form: s=side, k=how far they reach in */
const shade = (t, y0, y1, st, s, k, bend) => { let d = '', j = 0; for (let y = y0; y <= y1; y += st, j++) { const w = at(t, y), l = w * k * [1, .62, .84, .5][j % 4]; d += `M${n1(s * w)} ${n1(y)}q${n1(-s * l / 2)} ${bend} ${n1(-s * l)} ${n1(bend * 1.3)}`; } return d; };
/* rim at y=0, foot at y=41 */
const coupe = (l = DK, g = AU, w = 1) => G(l, w, `<path class="lq" d="M-18.3 3.6C-16.5 12-8 15.8 0 15.8S16.500 12 18.3 3.6Q0 7-18.3 3.6Z" fill="${g}" stroke="none"/><path d="M-20 0C-19.5 12-8 17-1.3 17.6C-.8 22-.8 30-1.1 35C-2 38.5-8 39-11 40.5Q0 43.5 11 40.5C8 39 2 38.5 1.1 35C.8 30 .8 22 1.3 17.6C8 17 19.5 12 20 0"/><ellipse rx="20" ry="2.4"/><path d="M16.500 5.5C14 11.5 8.5 14 4 15M14 6C11.800 11 7.5 12.9 3.5 13.8M11.500 6.3C9.800 10 6.5 11.6 3.2 12.4M-17 5.5C-15.5 9-13 11.5-10 13.2M-1 24h2M-1 26h2M-7.5 40Q0 41.7 6.5 40.2M2 40.6Q5 40.5 8 39.9" stroke-width="${w * .5}"/>`);
/* mouth at y=5, base at y=100 */
const BT = [28, 5.2, 31, 5.7, 36, 7.2, 42, 9.8, 50, 12.2, 58, 13, 100, 13];
const bottle = (l = DK, f = BL, cork = 1) => { let h = shade(BT, 31, 98, 1.45, 1, 1.15, .9) + shade(BT, 32, 98, 1.45, -1, .34, .6), c = ''; for (let i = 0; i < 9; i++) c += `M${n1(-4.7 - i * .1)} ${n1(9.5 + i * 2.2)}l${n1(9 + i * .2)} 1.9`; return G(l, 1, `<path d="M-4.2 8C-4.2 24-5 30-9 40C-12.5 48-13 53-13 60V97Q-13 100-10 100H10Q13 100 13 97V60C13 53 12.5 48 9 40C5 30 4.2 24 4.2 8Z" fill="${f}"/><path d="${h}" stroke-width=".55"/><path d="M-4.7 7H4.700L5.800 29Q0 32-5.8 29Z" fill="${f}"/><path d="${c}" stroke-width=".5"/>${cork ? `<g class="ck">${CORK(l, f)}</g>` : ''}<rect x="-5.5" y="4.8" width="11" height="3.2" rx="1.2" fill="${f}"/><path d="M-13 61Q0 64.5 13 61V86Q0 89.5-13 86Z" fill="${f}"/><path d="M-13 63Q0 66.5 13 63M-13 84Q0 87.5 13 84" stroke-width=".5"/><path transform="translate(-6 82) scale(.052)" d="${LOGO[0]}" fill="${l}" stroke="none"/>`); };
const CORK = (l, f) => `<path d="M-3.3 6L-3.6 0C-5.3-1.5-5.6-6-4-7.6Q0-9.6 4-7.6C5.600-6 5.3-1.5 3.6 0L3.300 6Z" fill="${f}" stroke="${l}"/><path d="M-4.3-2.4Q0-.8 4.3-2.4M4-6.5l-2.5.3M4.500-5l-3.5.4M4.600-3.7l-2.6.4M3.200 1.5l-2.6.3M3.100 3l-3.4.4M3 4.5l-2.4.3" stroke="${l}" stroke-width=".5" fill="none"/>`;
const LOB = (() => {
  const CP = [-65, 0, -61, 5, -56, 8.8, -50, 10.8, -43, 11.3, -37, 10.2, -33, 9.5];
  let tail = '', w = 9.3; for (let i = 0; i < 6; i++) { const y = -36.5 + i * 4.6; tail += `<path d="M${n1(-w)} ${y}Q0 ${y + 4} ${n1(w)} ${y}L${n1(w + 1.4)} ${y + 5.2}Q0 ${y + 9.5} ${n1(-w - 1.4)} ${y + 5.2}Z" fill="${BL}"/><path d="${[1, -1].map(s => [1.3, 2.4, 3.5, 4.5].map((q, j) => `M${n1(s * (w + q * .25))} ${n1(y + q + .3)}q${n1(-s * w * .22)} ${1.2} ${n1(-s * w * (j % 2 ? .4 : .58) * (s > 0 ? 1.15 : .7))} ${1.6}`).join('')).join('')}" stroke-width=".5"/>`; w -= .75; }
  const petal = a => `<g transform="translate(0 -9.8) rotate(${a})"><path d="M-1.2 0C-4.6 3-5.4 8.5-2.8 11.2Q0 12.6 2.8 11.2C5.400 8.5 4.6 3 1.2 0Z" fill="${BL}"/><path d="M0 2.5V10.500M-1.3 4V10.300M1.300 4V10.300M-2.6 5.5V9.500M2.600 5.5V9.500" stroke-width=".45"/></g>`;
  const cl = [-31, .6, -24, .5, -15, 3.2, -8, 4.8, 0, 3], half = `<path d="M10-45C17-47.5 21-45.5 26-40M10.500-41.5C17-42 21.5-38.5 24-32M10-38C15-36.5 18.5-32.5 19.5-27M9-51.5C16-54 22-53 28-48.5" stroke-width="1.3"/><path d="M10-43.8C16.500-46 20.5-44.2 25.2-39.4M10.500-40.3C16.500-40.8 20.7-37.6 23.2-31.8" stroke-width=".5"/><path d="M7-58.5C12-57.5 17.5-60.5 20.5-68L27-65.5C23.500-56.5 15.5-52 8.5-53Z" fill="${BL}"/><path d="M13.500-58.9C15-57 15.5-55.5 15.3-53.9M19.300-63.5C21.500-62.5 23-61.5 24-60.2M10-54c1.500.2 3 .1 4.2-.3M17-55.3c1.800-1 3.5-2.3 4.8-3.9M17.500-56.5c1.500-1 2.7-2.1 3.7-3.4M23.700-61.5l1.800-3.6M22.700-62l1.700-3.7" stroke-width=".5"/><g transform="translate(24 -66) rotate(20)"><path d="M-2.8 1C-9-5-11-15-7-24C-5-29-2-32 1.5-33.5C1.500-28 2-24 .5-19.5C4-21.5 7-25 8-29.5C12-23 11.5-13 7.5-5.5C5.500-1.5 2.5 1.6-2.8 1Z" fill="${BL}"/><path d="${(() => { let d = ''; for (let i = 0; i < 17; i++) { const y = -1.5 - i * 1.65, x = -at([-29, 3.5, -24, 7, -15, 9.3, -8, 7.8, 0, 3.8], y); d += `M${n1(x + .4)} ${n1(y)}q1.400-.7 ${[4.5, 2.8, 3.8, 2.2][i % 4]}-.7`; } for (let i = 0; i < 11; i++) { const y = -4 - i * 1.9, x = at([-26, 9.4, -20, 10.5, -13, 9.9, -5, 7, 0, 3.5], y); d += `M${n1(x - .3)} ${n1(y)}q-1.3-.6-${[3.6, 2.2][i % 2]}-.4`; } return d; })()}M.4-19.5C-1.5-15-1.5-10 0-5" stroke-width=".5"/></g><path d="M2.200-62C5-82 17-93 34-88C42-85.5 46-78 48-70M1.500-63C2-74 5-84 11-91" stroke-width=".7"/><circle cx="4.9" cy="-61.3" r="1.5" fill="${DK}" stroke="none"/>`;
  return G(DK, 1, `${half}<g transform="scale(-1 1)">${half}</g>${petal(-62)}${petal(62)}${petal(-31)}${petal(31)}${petal(0)}${tail}<path d="M0-67C4-62 9-57 10.8-50C12.500-42 11.5-37 9.5-33Q0-29.5-9.5-33C-11.5-37-12.5-42-10.8-50C-9-57-4-62 0-67Z" fill="${BL}"/><path d="M-10.5-47.5Q0-39 10.5-47.5M0-42V-32" stroke-width=".8"/><path d="${shade(CP, -60, -34, 1.3, 1, .62, .9)}${shade(CP, -60, -34, 1.3, -1, .4, .9)}M0-65V-50M-1.2-41v8M1.200-41v8" stroke-width=".5"/>`); })();
/* two minutes to midnight */
const WATCH = (() => { let t = '', r = ''; for (let i = 0; i < 60; i++) t += `<path transform="rotate(${i * 6})" d="M0-22.5v${i % 5 ? 1.5 : i % 15 ? 4 : 5.5}" stroke-width="${i % 5 ? .45 : 1.1}"/>`; for (let i = 0; i < 40; i++) r += `<path transform="rotate(${20 + i * 4})" d="M0-24.9v-1.9" stroke-width=".5"/>`; return G(DK, 1, `<circle cy="-63" r="4.6"/><circle cy="-63" r="3.4" stroke-width=".5"/><path d="M-2.7-58.7H2.700V-54.5H-2.7ZM-1-58.5v4M1-58.5v4" stroke-width=".7"/><circle cy="-27.5" r="27"/><circle cy="-27.5" r="24.6" stroke-width=".6"/><g transform="translate(0 -27.5)">${r}${t}<path d="M-.4 4L0-12.5L.4 4Z" fill="${DK}"/><path d="M.9 4.5L-3.9-18.8" stroke-width="1.1"/><circle r="1.7" fill="${DK}"/><circle cy="11" r="4.5" stroke-width=".5"/><path d="M0 11l2.200-3" stroke-width=".6"/></g>`); })();
const DUO = `<g transform="translate(-19 0) scale(.86) translate(0 -100)">${bottle()}</g><g transform="translate(15 -41.5)">${coupe()}</g>`;
/* flat ribbon bow with a pinstripe, only for the big moment */
const BOW = [1, -1].map(s => `<g transform="scale(${s} 1)"><path d="M2 2C12 6 19 17 34 20L46 27L45 18L55 15C41 11 34 6 26 4Z" fill="${DK}"/><path d="M2-2C10-20 34-29 45-19C53-11 44 4 29 5C18 6 8 4 2 2Z" fill="${RD}"/><path d="M8 0C17-9 32-15 40-11C44-7 36 1 27 2C19 3 12 2 8 0Z" fill="${DK}"/><path d="M5-3C13-17 34-25.5 43-17M14 9C20 14 27 18 36 20" fill="none" stroke="${BL}" stroke-width=".8"/></g>`).join('') + `<path d="M-6-5.5H6Q7.500 0 6 6H-6Q-7.5 0-6-5.5Z" fill="${RD}"/><path d="M-3.6-5.5Q-4.8 0-3.6 6M3.600-5.5Q4.800 0 3.6 6" fill="none" stroke="${BL}" stroke-width=".8"/>`;

/* ---------- the wavy card, fitted to the screen ---------- */
function wavy(x0, y0, x1, y1, ax, ay) {
  const w = x1 - x0, h = y1 - y0, nx = Math.max(3, Math.round(w / 92)), ny = Math.max(3, Math.round(h / 88)), p = [];
  const side = (n, f) => { const m = n * 8; for (let i = 1; i < m; i++) p.push(f(i / m, Math.cos(TAU * n * i / m))); };
  p.push([x0 - ax * .8, y0 - ay * .8]); side(nx, (t, c) => [x0 + w * t, y0 - ay * c]);
  p.push([x1 + ax * .8, y0 - ay * .8]); side(ny, (t, c) => [x1 + ax * c, y0 + h * t]);
  p.push([x1 + ax * .8, y1 + ay * .8]); side(nx, (t, c) => [x1 - w * t, y1 + ay * c]);
  p.push([x0 - ax * .8, y1 + ay * .8]); side(ny, (t, c) => [x0 - ax * c, y1 - h * t]);
  const n = p.length; return cr([p[n - 1], ...p, p[0], p[1]]).replace(/^M[^C]+C\S+ \S+ \S+ \S+ (\S+ \S+)/, 'M$1').replace(/C[^C]*$/, '') + 'Z';
}
let ro = null, key = '', timers = [];
const later = (ms, f) => timers.push(setTimeout(f, ms));
let app = null, dec = null;
function draw(first, spring) {
  if (!app || !dec) return; const host = dec.querySelector('.card'), q = s => app.querySelector(s), bd = q('#board'), gr = q('#grid'), bar = q('#bar'), tb = q('#top'); if (!host || app.hidden || !gr) return;
  const W = innerWidth, H = innerHeight, L = app.offsetLeft, aw = app.offsetWidth, top = tb.offsetTop + tb.offsetHeight, gb = bd.offsetTop + gr.offsetTop + gr.offsetHeight, by = bar.offsetTop, k = [W, H, L, aw, top, gb, by].join();
  if (k === key && !first) return; key = k;
  const x0 = L + 9, x1 = L + aw - 9, y0 = top + 9, y1 = by - 3, d = wavy(x0, y0, x1, y1, 5, 8.5), e = wavy(x0 + 3.5, y0 + 4, x1 - 3.5, y1 - 4, 5, 8.5);
  /* a small still life takes whatever room is left under the board */
  const fh = y1 - 19 - (gb + 9), fw = gr.offsetWidth; let fr = '';
  if (fh > 30) { const s = Math.min(fh / 96, fw / 300), y = gb + 9 + (fh + 95 * s) / 2, D = Math.min(fw * .5 - 40 * s, 104 * s + 38);
    [[DUO, -1], [LOB, 0], [WATCH, 1]].forEach(([g, o]) => { fr += `<g transform="translate(${n1(L + aw / 2 + o * D)} ${n1(y)})"><g class="fr"><g transform="scale(${s.toFixed(3)})">${g}</g></g></g>`; }); }
  host.innerHTML = svg(`<path d="${d}" fill="${BL}"/><path d="${e}" fill="none" stroke="${DK}" stroke-width=".8"/>${fr}`, `width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"`);
  if (first && spring) {
    host.querySelectorAll('.fr').forEach((f, i) => spring(f, [{ transform: `translateY(${7 + i * 3}px)` }, { transform: 'none' }], { stiffness: 170, damping: 14 }));
  }
}

/* ---------- the mark: a glass of champagne and a pen circle ---------- */
const high = mk => mk.querySelector('.pn').viewBox.baseVal.height;
const wave = (y, a, len, ph, x0, x1) => { let d = `M${x0} ${n1(y + a * Math.sin(ph))}`; for (let x = x0; x < x1; x += len / 4) { const q = u => y + a * Math.sin(ph + (u - x0) / len * TAU), m = x + len / 8, e = x + len / 4; d += `Q${n1(m)} ${n1(2 * q(m) - (q(x) + q(e)) / 2)} ${n1(e)} ${n1(q(e))}`; } return d; };
function pen(r, H) {
  const cx = 50 + (r(3) - .5) * 3, cy = H / 2 + 1 + (r(4) - .5) * 3, rx = 47.5, ry = H * .455, a0 = -2.15 - r(5) * .7, sw = TAU + .62 + r(6) * .25, N = 40, tilt = (r(7) - .5) * .12, L = [], R = [], C = [];
  const at = t => { const a = a0 + sw * t, g = .955 + .085 * t + .012 * Math.sin(a * 2 + r(8) * 6), s = v => Math.sign(v) * Math.abs(v) ** .82, x = rx * g * s(Math.cos(a)), y = ry * g * s(Math.sin(a)); return [cx + x - y * tilt, cy + y + x * tilt]; };
  for (let i = 0; i <= N; i++) { const t = i / N, a = a0 + sw * t, p = at(t), q = at(t + .004), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, w = (.4 + 1.75 * Math.abs(Math.sin(a + .75)) ** 1.6) * Math.min(1, t * 9 + .25, (1 - t) * 6 + .12); C.push(p); L.push([p[0] - dy / l * w, p[1] + dx / l * w]); R.unshift([p[0] + dy / l * w, p[1] - dx / l * w]); }
  return [cr(L) + cr(R).replace('M', 'L') + 'Z', cr(C)];
}
const penSvg = (r, H, i) => { const [f, c] = pen(r, H), id = 'bylgja-p' + ++uid; return svg(`<mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="${n1(H + 20)}"><path class="pc" pathLength="100" d="${c}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="100 200"/></mask><path class="pf" data-m="${id}" d="${f}" fill="${RD}"/>`, `class="pn" viewBox="0 0 100 ${n1(H)}" preserveAspectRatio="none"`); };
function mark({ i, r }) {
  const H = 100 * asp, y = 12 + r(1) * 3, ph = r(2) * 6, rot = (r(0) - .5) * 5; let foam = '', bub = '';
  for (let k = 0; k < 15; k++) { const x = 2 + k * 7 + r(20 + k) * 5; foam += `<circle cx="${n1(x)}" cy="${n1(y + 1.5 * Math.sin(ph + (x + 60) / 74 * TAU) + 2.6 + r(40 + k) * 4.5)}" r="${n1(.5 + r(30 + k) * .8)}"/>`; }
  for (let k = 0; k < 6; k++) { const x = k % 2 ? 84 + r(50 + k) * 12 : 4 + r(50 + k) * 12; bub += `<circle class="b" cx="${n1(x)}" cy="${n1(26 + r(60 + k) * (H - 34))}" r="${n1(.9 + r(70 + k) * 1.1)}"/>`; }
  const top = wave(y, 1.5, 74, ph, -60, 162);
  return `<span class="gl">${svg(`<rect class="st" x="${n1(44 + r(9) * 12)}" y="-4" width="4" height="${n1(H + 4)}" rx="2" fill="${AU}"/><g class="tl" style="transform:rotate(${n1(rot)}deg)"><g class="lv"><g class="cr"><path d="${wave(y, 9, 62, ph, -80, 180)}V${n1(y + 14)}H-80Z" fill="${AU}"/></g><path class="w2" d="${wave(y - 1, 2.2, 58, ph + 2, -60, 160)}V${n1(y + 20)}H-60Z" fill="#e2b25a"/><path d="${top}V${n1(H * 2.2)}H-60Z" fill="${AU}"/><path d="${top}" fill="none" stroke="#fff4da" stroke-width="2.2"/><g fill="#fff4da">${foam}</g><g fill="none" stroke="#b9791c" stroke-width=".6">${bub}</g></g></g>`, `viewBox="0 0 100 ${n1(H)}" preserveAspectRatio="none"`)}</span>${penSvg(r, H, i)}`;
}
const ping = (sfx, f, vol = .05, at = 0) => { sfx.tone({ f, t: .28, vol, at }); sfx.tone({ f: f * 2.76, t: .13, vol: vol * .35, at }); };
const NOTES = [1568, 1760, 2093, 2349, 2637];
const usePen = (mk, on) => { const p = mk.querySelector('.pf'); if (p) on ? p.setAttribute('mask', `url(#${p.dataset.m})`) : p.removeAttribute('mask'); };
const FOAM = ['#fff4da', AU, '#e2b25a'];

function stamp(b, { i, r, mk, fx, spring, sfx, calm }) {
  if (calm) return; const q = s => mk.querySelector(s), H = high(mk), at = fx.at(b), sx = at.x + (r(9) - .5) * .12 * at.w, bot = at.y + at.h / 2;
  /* a quick pour from above hits the bottom of the glass */
  q('.st').animate([{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1, offset: .22, easing: 'linear' }, { transform: 'scaleY(1)', opacity: 1, offset: .7 }, { transform: 'scaleY(1) scaleX(.2)', opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'backwards' });
  spring(q('.lv'), [{ transform: `translateY(${n1(H)}px)` }, { transform: 'none' }], { stiffness: 210, damping: 16.5, delay: 60 });
  const side = r(0) > .5 ? 1 : -1, rest = q('.tl').style.transform;
  spring(q('.tl'), [{ transform: `rotate(${side * 15}deg)` }, { transform: rest }], { stiffness: 210, damping: 7, delay: 70 });
  spring(q('.cr'), [{ transform: `translateX(${side * 46}px) scaleY(1.3)` }, { transform: 'translateX(0) scaleY(0)' }], { stiffness: 46, damping: 11, delay: 90 });
  spring(q('.w2'), [{ transform: `translateX(${side * -40}px) scaleY(1.8)` }, { transform: 'none' }], { stiffness: 90, damping: 9, delay: 90 });
  mk.querySelectorAll('.b').forEach((c, k) => spring(c, [{ transform: `translateY(${n1(H * (.5 + r(k) * .5))}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 38, damping: 11, delay: 200 + k * 45 }));
  spring(b.querySelector('.txt'), [{ transform: 'translateY(4px) rotate(0deg)' }, { transform: `translateY(-5px) rotate(${side * -2.5}deg)`, offset: .18 }, { transform: 'none' }], { stiffness: 200, damping: 11, delay: 70 });
  setTimeout(() => { fx.burst({ x: sx, y: bot - 3, n: 9, angle: -Math.PI / 2, arc: 1.9, speed: [90, 230], size: [1.2, 2.8], gravity: 900, drag: 1, life: [.3, .5], colors: FOAM }); }, 80);
  setTimeout(() => { fx.burst({ x: at.x, y: at.y - at.h * .38, n: 10, angle: -Math.PI / 2, arc: 1.5, speed: [60, 170], size: [1.2, 2.6], gravity: 520, drag: 1.2, life: [.35, .6], colors: FOAM, shapes: ['dot'] }); }, 250);
  /* one confident pen stroke around the guess */
  usePen(mk, 1); q('.pc').animate([{ strokeDashoffset: 100.5, easing: 'cubic-bezier(.35,.1,.4,1)' }, { strokeDashoffset: 0 }], { duration: 430, delay: 190, fill: 'backwards' }).finished.then(() => usePen(mk, 0)).catch(() => {});
  sfx.noise({ t: .28, vol: .1, f: 2600, to: 6500, q: .5, type: 'highpass', at: .06 }); sfx.tone({ f: 260, to: 560, t: .1, vol: .05, at: .07 }); sfx.tone({ f: 330, to: 700, t: .09, vol: .035, at: .16 });
  ping(sfx, NOTES[i % 5], .045, .27);
}
function unmark(b, { r, mk, fx, spring, sfx }) {
  const q = s => mk.querySelector(s); if (!q('.lv')) return; const H = high(mk), side = r(0) > .5 ? -1 : 1, at = fx.at(b);
  mk.getAnimations({ subtree: true }).forEach(a => a.cancel()); usePen(mk, 1);
  /* drunk up: the glass tips, the level runs out, the ribbon of ink is pulled back */
  const o = { duration: 300, fill: 'forwards' };
  q('.pc').animate([{ strokeDashoffset: 0, easing: 'cubic-bezier(.4,0,.8,.6)' }, { strokeDashoffset: 100.5 }], { duration: 230, fill: 'forwards' });
  q('.tl').animate([{ transform: q('.tl').style.transform, easing: 'cubic-bezier(.3,0,.5,1)' }, { transform: `rotate(${side * 17}deg)`, offset: .45 }, { transform: `rotate(${side * 24}deg)` }], o);
  spring(b.querySelector('.txt'), [{ transform: 'none' }, { transform: `translateY(3px) rotate(${side * 2.5}deg)`, offset: .3 }, { transform: 'none' }], { stiffness: 260, damping: 12 });
  sfx.noise({ t: .22, vol: .09, f: 700, to: 2600, q: 3, type: 'bandpass' }); sfx.tone({ f: 420, to: 210, t: .09, vol: .045, at: .05 }); sfx.tone({ f: 360, to: 170, t: .1, vol: .04, at: .16 });
  setTimeout(() => fx.burst({ x: at.x + side * -at.w * .36, y: at.y + at.h * .4, n: 4, angle: Math.PI / 2, arc: 1, speed: [20, 70], size: [1.2, 2.2], gravity: 500, life: [.25, .4], colors: FOAM }), 210);
  return q('.lv').animate([{ transform: 'none', easing: 'cubic-bezier(.5,0,.8,.5)' }, { transform: `translateY(${n1(H * 1.45)}px)` }], o).finished;
}

/* ---------- four in a row: clink, pop, and the cork pulls a ribbon through ---------- */
const flight = (e, path, ms, o = {}) => { const l = path.getTotalLength(), f = []; for (let k = 0; k <= 26; k++) { const p = path.getPointAtLength(l * k / 26); f.push({ transform: `translate(${n1(p.x)}px,${n1(p.y)}px) rotate(${(o.spin || 700) * k / 26}deg) scale(${o.s || 1})`, opacity: 1 }); } return e.animate(f, { duration: ms, delay: o.delay || 0, easing: 'cubic-bezier(.2,.5,.6,1)', fill: 'both' }); };
function line(cells, { fx, spring, sfx, calm, board }) {
  if (!app) return; app.querySelector('.show')?.remove(); if (calm) return;
  const A = app.getBoundingClientRect(), P = cells.map(c => { const q = fx.at(c); return { x: q.x - A.left, y: q.y - A.top, w: q.w, h: q.h }; });
  /* the glasses swing together in pairs */
  const vert = Math.abs(P[1].x - P[0].x) < 5; let dx = Math.sign(P[1].x - P[0].x), dy = Math.sign(P[1].y - P[0].y);
  cells.forEach((c, k) => { const s = k % 2 ? -1 : 1; spring(c, [{ transform: 'none' }, { transform: `translate(${-s * dx * 9}px,${-s * dy * 9 - 3}px) rotate(${-s * (dx || 1) * 5}deg) scale(1.04)`, offset: .13 }, { transform: `translate(${s * dx * 6}px,${s * dy * 6 - 5}px) rotate(${s * (dx || 1) * 6}deg) scale(1.05)`, offset: .3 }, { transform: 'none' }], { stiffness: 190, damping: 13 }); });
  setTimeout(() => { for (const k of [0, 2]) { const x = (P[k].x + P[k + 1].x) / 2 + A.left, y = (P[k].y + P[k + 1].y) / 2 - P[k].h * .3 + A.top; fx.burst({ x, y, n: 16, angle: -Math.PI / 2, arc: 2.4, speed: [90, 290], size: [1.5, 3.4], gravity: 700, colors: FOAM, shapes: ['dot'] }); fx.burst({ x, y, n: 6, even: true, speed: [150, 170], size: [3, 4], gravity: 0, drag: 6, life: [.25, .32], colors: ['#fff'], shapes: ['line'] }); } fx.shake(board, 3); }, 210);
  ping(sfx, 2093, .07, .2); ping(sfx, 2637, .06, .24); ping(sfx, 3136, .04, .3);
  /* bottle comes up under the lower end of the row */
  const Q = P[0].y > P[3].y + 5 ? P : P[0].y < P[3].y - 5 ? [...P].reverse() : P, a = Q[0], z = Q[3], ux = (z.x - a.x) / 3, uy = (z.y - a.y) / 3, ul = Math.hypot(ux, uy), nx = -uy / ul, ny = ux / ul, W = A.width, Hh = A.height;
  const bx = Math.max(34, Math.min(W - 34, vert ? a.x + (a.x > W / 2 ? -52 : 52) : a.x - Math.sign(ux) * 6)), my = Math.max(Hh * .5, Math.min(Hh - 118, a.y + a.h * .95)), lean = Math.max(-16, Math.min(16, (a.x - bx) * .3 + (vert ? 0 : Math.sign(ux) * -7)));
  const rib = [[a.x - ux * .62, a.y - uy * .62 + (vert ? 0 : 6)]]; for (let k = 0; k <= 6; k++) { const s = (k % 2 ? 1 : -1) * (k % 6 ? 9 : 5); rib.push([a.x + ux * k / 2 + nx * s, a.y + uy * k / 2 + ny * s]); } rib.push([z.x + ux * .62, z.y + uy * .62]);
  const out = [z.x + ux * 3 + nx * 30, z.y + uy * 3 - 60], dr = cr(rib), full = cr([[bx + lean * .3, my - 6], [(bx + rib[0][0]) / 2 - ux * .35, (my + rib[0][1]) / 2], ...rib, [z.x + ux * 1.6, z.y + uy * 1.6 - 14], out]);
  const S = document.createElement('div'); S.className = 'show'; S.innerHTML = svg(`<g class="bt" style="transform-origin:${n1(bx)}px ${n1(my + 170)}px"><g transform="translate(${n1(bx)} ${n1(my)}) rotate(${n1(lean)}) scale(1.5) translate(0 -5)"><path d="M-6-9H6V8C6 24 7 30 11 39C14.500 47 15 53 15 60V102H-15V60C-15 53-14.5 47-11 39C-7 30-6 24-6 8Z" fill="${BL}" stroke="${BL}" stroke-width="3" stroke-linejoin="round"/>${bottle()}</g></g><path class="fl" d="${full}" fill="none"/><g fill="none" stroke-linejoin="round">${[[RD, 14], [BL, 10.4], [RD, 9]].map(([c, w]) => `<path class="rr" pathLength="100" d="${dr}" stroke="${c}" stroke-width="${w}"/>`).join('')}</g><g class="kn" transform="translate(${n1((Q[1].x + Q[2].x) / 2)} ${n1((Q[1].y + Q[2].y) / 2)})"><g class="kb" opacity="0">${'<g transform="scale(1.25)">' + BOW + '</g>'}</g></g><g class="co" opacity="0">${CORK(DK, BL)}</g>`, `width="${W}" height="${n1(Hh)}" viewBox="0 0 ${W} ${n1(Hh)}"`);
  app.append(S); const q = s => S.querySelector(s), bt = q('.bt'), FL = 620, T0 = 430;
  spring(bt, [{ transform: 'translateY(260px) rotate(9deg)' }, { transform: 'none' }], { stiffness: 230, damping: 19, delay: 60 });
  bt.animate([0, 1, -1, 1.3, -1.3, 1.6, 0].map(v => ({ transform: `translateX(${v * 1.6}px) rotate(${v}deg)` })), { duration: 190, delay: T0 - 180 });
  S.querySelectorAll('.rr').forEach(e => { e.style.strokeDasharray = '100 220'; e.style.strokeDashoffset = 101; });
  setTimeout(() => { if (!S.isConnected) return; const c = q('.ck'); if (c) c.style.display = 'none'; const path = q('.fl'); flight(q('.co'), path, FL, { s: 1.5 }); S.querySelectorAll('.rr').forEach(e => e.animate([{ strokeDashoffset: 101 }, { strokeDashoffset: 0 }], { duration: FL * .78, delay: FL * .13, easing: 'cubic-bezier(.2,.5,.6,1)', fill: 'both' }));
    spring(bt, [{ transform: 'translateY(16px) scale(1.03,.95)' }, { transform: 'none' }], { stiffness: 420, damping: 12 });
    const mx = bx + A.left + lean * .3, mY = my + A.top - 4; fx.burst({ x: mx, y: mY, n: 30, angle: -Math.PI / 2 + lean / 57, arc: .9, speed: [160, 520], size: [1.8, 4.6], gravity: 720, colors: FOAM, shapes: ['dot'] }); fx.shake(board, 5);
    const l = path.getTotalLength(); for (let k = 1; k < 15; k++) setTimeout(() => { if (!S.isConnected) return; const t = k / 15, p = path.getPointAtLength(l * (1 - (1 - t) ** 1.55)); fx.burst({ x: p.x + A.left, y: p.y + A.top, n: 5, speed: [10, 70], size: [1.5, 3.8], gravity: 170, life: [.4, .8], colors: FOAM, shapes: ['dot'] }); }, FL * k / 15); }, T0);
  sfx.noise({ t: .09, vol: .34, f: 1500, to: 300, at: T0 / 1000 }); sfx.tone({ f: 520, to: 130, t: .09, vol: .16, at: T0 / 1000 }); sfx.noise({ t: .7, vol: .07, f: 3200, to: 7000, q: .4, type: 'highpass', at: T0 / 1000 + .04 });
  setTimeout(() => { if (!S.isConnected) return; const k = q('.kb'); k.setAttribute('opacity', 1); spring(k, [{ transform: 'scale(.1,.5) rotate(-35deg)' }, { transform: 'none' }], { stiffness: 330, damping: 11 }); ping(sfx, 1760, .04); cells.forEach((c, j) => spring(c, [{ transform: 'none' }, { transform: 'scale(.94)', offset: .2 }, { transform: 'none' }], { stiffness: 420, damping: 12, delay: j * 25 })); }, T0 + FL * .92);
  /* then it unties itself so the guesses can be read */
  setTimeout(() => { if (!S.isConnected) return; q('.kb').animate([{ transform: 'none' }, { transform: 'scale(1.15)', offset: .3 }, { transform: 'scale(.1) rotate(30deg)', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }); S.querySelectorAll('.rr').forEach(e => e.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -101 }], { duration: 520, delay: 120, easing: 'cubic-bezier(.5,0,.7,.7)', fill: 'forwards' })); bt.animate([{ transform: 'none' }, { transform: 'translateY(-10px)', offset: .25 }, { transform: 'translateY(300px) rotate(8deg)' }], { duration: 460, easing: 'cubic-bezier(.5,0,.8,.5)', fill: 'forwards' }).finished.then(() => setTimeout(() => S.remove(), 260)).catch(() => {}); }, 2150);
}

/* ---------- BINGÓ: the coupe tower ---------- */
function party({ fx, spring, sfx, root, decor, calm }) {
  timers.forEach(clearTimeout); timers = []; const pt = root.querySelector('#pt'), W = innerWidth, H = innerHeight, bingo = pt.textContent.startsWith('BING');
  pt.getAnimations().forEach(a => a.cancel()); const alive = f => () => { if (root.open) f(); };
  if (bingo) { pt.setAttribute('aria-label', 'BINGÓ!'); pt.innerHTML = svg(`<mask id="bylgja-w" maskUnits="userSpaceOnUse" x="-60" y="-120" width="400" height="200">${STR.map(([w, p]) => `<path pathLength="100" d="${cr(pairs(p))}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="100 200"/>`).join('')}</mask><g class="ink" mask="url(#bylgja-w)"><path transform="scale(.25)" d="${BINGO}" fill="${RD}"/></g>`, 'viewBox="-44 -107 358 161" class="wr"'); } else pt.removeAttribute('aria-label');
  if (!calm) { if (bingo) { let t = 300; const ms = [360, 640, 280, 200, 400, 230, 60, 80, 110, 60]; pt.querySelectorAll('mask path').forEach((e, i) => { e.animate([{ strokeDashoffset: 101, opacity: 0 }, { strokeDashoffset: 100, opacity: 1, offset: .01 }, { strokeDashoffset: 0, opacity: 1 }], { duration: ms[i], delay: t, easing: 'cubic-bezier(.45,.15,.5,.95)', fill: 'backwards' }); t += ms[i] * .93 + (i > 4 ? 60 : 0); }); later(t + 80, () => { const k = pt.querySelector('.ink'); if (k) k.removeAttribute('mask'); }); later(t, alive(() => { spring(pt, [{ transform: 'scale(1.07) rotate(-1.5deg)' }, { transform: 'none' }], { stiffness: 300, damping: 9 }); ping(sfx, 2637, .05); })); }
    else pt.animate([{ clipPath: 'inset(-20% 100% -20% -5%)', WebkitClipPath: 'inset(-20% 100% -20% -5%)' }, { clipPath: 'inset(-20% -10% -20% -5%)', WebkitClipPath: 'inset(-20% -10% -20% -5%)' }], { duration: 1100, delay: 420, easing: 'cubic-bezier(.45,.1,.4,1)', fill: 'backwards' }); }
  const cx = W / 2, yB = pt.getBoundingClientRect().top + (bingo ? -16 : -24), yT = 10; let n = yB > 300 ? 4 : 3, k = Math.min(1.7, (yB - yT - 56) / (n * 40 + 2), W * .74 / (n * 40)); const tY = yB + 10, gl = [];
  for (let j = 0; j < n; j++) for (let m = 0; m <= j; m++) gl.push({ j, x: cx + (m - j / 2) * 40 * k, y: yB - (n - j) * 40.4 * k });
  const N = Math.max(4, Math.round(W / 78)), edge = []; for (let i = -4; i <= N * 8 + 4; i++) edge.push([W * i / (N * 8), tY - 7 * Math.cos(TAU * i / 8)]); const ed = cr(edge);
  let ray = ''; const burst = (x, y, R, c, d) => { let s = ''; for (let i = 0; i < 24; i++) { const a = i * TAU / 24, q = i % 2 ? .72 : 1, C = Math.cos(a), S = Math.sin(a); s += `<path d="M${n1(C * R * .24)} ${n1(S * R * .24)}L${n1(C * R * q)} ${n1(S * R * q)}"/><circle cx="${n1(C * R * (q + .1))}" cy="${n1(S * R * (q + .1))}" r="${i % 2 ? .8 : 1.4}" fill="${c}" stroke="none"/>`; } ray += `<g transform="translate(${n1(x)} ${n1(y)})"><g class="fw" data-d="${d}" stroke="${c}" stroke-width=".8" stroke-linecap="round">${s}</g></g>`; };
  const R = Math.min(W * .2, yB * .24); burst(W * .17, yB * .3, R, BL, 700); burst(W * .86, yB * .52, R * .8, AU, 1500); burst(W * .14, yB * .74, R * .55, AU, 2100);
  const g0 = gl[0], bs = Math.min(1.25, k * 1.05), casc = gl.map(g => [-1, 1].map(s => { const y2 = g.j === n - 1 ? yB : g.y + 44 * k, sx = g.j === n - 1 ? 21 : 20; return `<path class="cs" data-j="${g.j}" pathLength="100" d="M${n1(g.x + s * 17 * k)} ${n1(g.y + 1)}C${n1(g.x + s * 21.5 * k)} ${n1(g.y - 1)} ${n1(g.x + s * 20.5 * k)} ${n1(g.y + 14 * k)} ${n1(g.x + s * sx * k)} ${n1(y2)}"/>`; }).join('')).join('');
  decor.innerHTML = svg(`${ray}<path d="${ed}V${H + 60}H-40Z" fill="${BL}"/><path d="${ed}" fill="none" stroke="${DK}" stroke-width=".8" transform="translate(0 7)"/><path class="pool" pathLength="100" d="${ed}" fill="none" stroke="${AU}" stroke-width="5"/><g fill="${DK}" stroke="${BL}" stroke-width="1"><ellipse cx="${n1(cx)}" cy="${n1(yB + 2.5)}" rx="${n1(20 * n * k + 4)}" ry="5.5"/><ellipse cx="${n1(cx)}" cy="${n1(yB)}" rx="${n1(20 * n * k + 4)}" ry="5.5"/></g>${gl.map(g => `<g transform="translate(${n1(g.x)} ${n1(g.y)}) scale(${k.toFixed(3)})"><g class="gg" data-j="${g.j}">${coupe(BL, AU, 1)}</g></g>`).join('')}<g fill="none" stroke="${AU}" stroke-width="${n1(1.7 * k)}" stroke-linecap="round" opacity=".85">${casc}</g><path class="pr" d="M${n1(cx)} ${n1(g0.y - 26 * bs)}V${n1(g0.y + 10 * k)}" stroke="${AU}" stroke-width="${n1(4 * bs)}" stroke-linecap="round"/><g transform="translate(${n1(cx + 3 * bs)} ${n1(g0.y - 27 * bs)})"><g class="pb"><g transform="rotate(-112) scale(${bs}) translate(0 -5)">${bottle(BL, DK, 0)}</g></g></g><g class="ckz"></g>`, `width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"`);
  const all = s => [...decor.querySelectorAll(s)]; if (calm) return;
  const t0 = 820, step = 330;
  all('.gg').forEach(e => { const j = +e.dataset.j, l = e.querySelector('.lq'); spring(e, [{ transform: 'translateY(-50px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 420, damping: 19, delay: 120 + (n - j) * 70 }); spring(l, [{ transform: 'scale(.2,0)' }, { transform: 'none' }], { stiffness: 120, damping: 14, delay: t0 + j * step }); });
  spring(decor.querySelector('.pb'), [{ transform: 'translate(120px,-90px) rotate(75deg)' }, { transform: 'none' }], { stiffness: 150, damping: 16, delay: 360 });
  const pr = decor.querySelector('.pr'); pr.style.transformOrigin = `${cx}px ${g0.y - 26 * bs}px`; pr.animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 130, delay: t0 - 110, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'backwards' });
  all('.cs').forEach(e => { const j = +e.dataset.j; e.style.strokeDasharray = '100 220'; e.animate([{ strokeDashoffset: 101, opacity: 0 }, { strokeDashoffset: 100, opacity: 1, offset: .01 }, { strokeDashoffset: 0, opacity: 1 }], { duration: 240, delay: t0 + (j + 1) * step - 210, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'backwards' }); });
  all('.pool').forEach(e => { e.style.strokeDasharray = '100 200'; e.style.strokeDashoffset = 0; e.animate([{ strokeDasharray: '0 50 0 50', strokeDashoffset: 0, opacity: 0 }, { strokeDasharray: '0 50 0 50', opacity: 1, offset: .02 }, { strokeDasharray: '0 0 100 0', opacity: 1 }], { duration: 1300, delay: t0 + n * step + 40, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'backwards' }); });
  all('.fw').forEach(e => { const d = +e.dataset.d; spring(e, [{ transform: 'scale(.05) rotate(-25deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 170, damping: 13, delay: d }); later(d + 60, alive(() => { const r = e.getBoundingClientRect(); fx.firework({ x: r.left + r.width / 2, y: r.top + r.height / 2, colors: [BL, AU, '#fff'], size: .75, quiet: d > 800 }); })); });
  for (let j = 0; j <= n; j++) later(t0 + j * step + 30, alive(() => { const row = gl.filter(g => g.j === Math.min(j, n - 1)); ping(sfx, NOTES[Math.min(4, j)], .045); sfx.noise({ t: .3, vol: .05, f: 3000, to: 6500, q: .4, type: 'highpass' }); row.forEach(g => fx.burst({ x: g.x, y: g.y + 2, n: j === n ? 9 : 6, angle: -Math.PI / 2, arc: 1.7, speed: [50, 190], size: [1.2, 3], gravity: 420, life: [.4, .8], colors: FOAM, shapes: ['dot'] })); }));
  for (let j = 0; j < 7; j++) later(1500 + j * 330, alive(() => fx.burst({ x: cx + (Math.random() - .5) * 150 * k, y: yB - Math.random() * 60, n: 7, angle: -Math.PI / 2, arc: 1.3, speed: [30, 90], size: [1.5, 4.5], gravity: -130, drag: .8, life: [1.2, 2.2], colors: ['#fff3cf', AU, BL], shapes: ['ring'] })));
  /* the bottle straightens up when the glasses are full */
  later(3350, alive(() => { spring(decor.querySelector('.pb'), [{ transform: 'none' }, { transform: 'translate(190px,-150px) rotate(50deg)' }], { stiffness: 60, damping: 15, keep: true }); pr.style.transformOrigin = `${cx}px ${g0.y + 10 * k}px`; pr.animate([{ transform: 'none' }, { transform: 'scaleY(0)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' }); all('.cs').forEach(e => e.animate([{ strokeDashoffset: 0, opacity: 1 }, { strokeDashoffset: -101, opacity: 1 }], { duration: 300, delay: 120 + e.dataset.j * 260, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' })); }));
  /* corks */
  const z = decor.querySelector('.ckz'); [[.02, 1, 1000], [.98, -1, 1900], [.03, 1, 2800]].forEach(([fxx, s, d], i) => later(d, alive(() => { const x0 = W * fxx, y0 = tY - 6, vx = s * W * (.4 + .12 * (i % 3)), vy = -Math.sqrt(2 * 1150 * (yB * (.78 - .1 * (i % 3)))), T = 1.5, f = []; for (let q = 0; q <= 24; q++) { const t = T * q / 24; f.push({ transform: `translate(${n1(x0 + vx * t)}px,${n1(y0 + vy * t + 575 * t * t)}px) rotate(${s * 620 * t}deg) scale(1.7)` }); }
    const e = document.createElementNS(NS, 'g'); e.innerHTML = CORK(DK, BL); z.append(e); e.animate(f, { duration: T * 1000, fill: 'both' }).finished.then(() => e.remove()).catch(() => {}); sfx.noise({ t: .07, vol: .16, f: 1300, to: 300 }); sfx.tone({ f: 480, to: 140, t: .07, vol: .08 });
    fx.burst({ x: x0, y: y0, n: 20, angle: -Math.PI / 2 + s * .5, arc: .8, speed: [140, 460], size: [1.5, 4.2], gravity: 640, colors: FOAM, shapes: ['dot'] }); })));
}

const wavStrip = (c, w = 1.2) => uri(svg(`<path d="M-10 7Q0-1 10 7T30 7T50 7" fill="none" stroke="${c}" stroke-width="${w}"/>`, 'width="40" height="12" viewBox="0 0 40 12"'));
const ORN = uri(svg(`<svg x="50%" y="50%" overflow="visible"><path d="M0-4.2Q.5-.5 4.2 0Q.5 .5 0 4.2Q-.5 .5-4.2 0Q-.5-.5 0-4.2Z" fill="${DK}"/></svg>`, 'width="100%" height="100%"'));
const logoPaths = `<path d="${LOGO.slice(0, 7).join('')}"/><path transform="translate(-52)" d="${LOGO.slice(7).join('')}"/>`;
const thumb = (() => { let g = '', l = ''; const x0 = 22, y0 = 56, c = 16, h = 16.6; for (const [a, b, q] of [[1, 0, -12], [3, 1, 8], [0, 2, -6], [1, 2, 10], [2, 2, -14], [3, 2, 5], [4, 3, -9], [2, 4, 12]]) { const x = x0 + a * c, y = y0 + b * h; g += `<rect x="${n1(x)}" y="${n1(y + 2.2)}" width="${c}" height="${h - 2.2}" fill="${AU}"/><ellipse cx="${n1(x + 8)}" cy="${n1(y + 9)}" rx="6.9" ry="6" transform="rotate(${q * 2} ${n1(x + 8)} ${n1(y + 9)})" fill="none" stroke="${RD}" stroke-width="1.1"/>`; }
  for (let i = 0; i < 6; i++) l += `M${x0 + i * c} ${y0}v${h * 5}M${x0} ${n1(y0 + i * h)}h${c * 5}`;
  return svg(`<rect width="124" height="158" fill="${DK}"/><path d="${wavy(9, 10, 115, 150, 3.6, 4.6)}" fill="${BL}"/><path d="${wavy(12.5, 13.5, 111.5, 146.5, 3.6, 4.6)}" fill="none" stroke="${DK}" stroke-width=".5"/>${g}<path d="${l}" stroke="${DK}" stroke-width=".6"/><g transform="translate(22 45) scale(.0572)" fill="${DK}">${logoPaths}</g>`, 'viewBox="0 0 124 158"'); })();

const T = '[data-t=bylgja]';
SKP.theme({
  id: 'bylgja', name: 'Kampavín', bar: DK, fonts: 'family=Viaoda+Libre&family=Mea+Culpa&family=Jost:wght@500;600;700',
  fit: { w: .81, h: .6 }, ratio: 1.36,
  css: `
${T}{--bg:${DK};--ink:#5a0717;--accent:${DK};--accent-ink:#fff3ef;--btn:${BL};--btn-ink:#7a0a1f;--alt:transparent;--alt-ink:#fde3df;--sheet:#f9e0da;--sheet-ink:#5a0717;--sheet-dim:#8a3a47;--field:#fff6f3;--field-ink:#5a0717;--line:rgba(140,12,35,.24);--fd:'Viaoda Libre','Bodoni 72',Didot,serif;--ft:Jost,'Avenir Next',sans-serif;--r:99px;--pad:21px;--gap:0px;--party:#7c0a1f;--party-ink:#7a0a1f;--cell-weight:500}
${T} #decor{background:${DK}}
${T} #decor .card,${T} #decor svg{position:absolute;left:0;top:0;display:block}
${T} .pill{padding:0 8px;font-weight:600;font-size:16px;letter-spacing:.02em}
${T} #styleb{margin-left:-8px}${T} #menub{margin-right:-10px}
${T} #tag{position:absolute;left:68px;font-size:12.5px;padding:2px 10px;background:none;color:#fde3df;box-shadow:inset 0 0 0 1px rgba(253,227,223,.6)}
${T} .logo{pointer-events:none;z-index:3;margin:24px 0 13px;font-size:16px;line-height:1;color:${DK}}
${T} .logo svg{display:block;width:90%;max-width:360px;margin:0 auto;overflow:visible}
${T} .board{align-items:flex-start;padding-bottom:17px}
@media (min-height:600px){${T} .board{padding-bottom:84px}}
@media (min-height:760px){${T} .board{padding-bottom:122px}${T} #cg .board{padding-bottom:8px}${T} .logo{margin:28px 0 18px}}
@media (max-height:599px){${T} .logo{margin:21px 0 9px;visibility:visible!important}${T} .logo svg{width:76%}}
@media (max-height:500px){${T} .logo{margin:12px 0 5px}${T} .logo svg{width:60%}}
${T} #bar{padding-top:14px;color:#fff0ec}
${T} #msg{font-size:16px;font-weight:500}${T} #msg b{font-weight:700}
${T} #msg .num{font-size:33px;line-height:.95;margin-bottom:3px}
${T} .btn{font-size:21px;letter-spacing:.01em;box-shadow:inset 0 0 0 3px var(--btn),inset 0 0 0 4px rgba(140,12,35,.5);padding-bottom:10px}
${T} .panel .btn,${T} .sheet .btn{box-shadow:inset 0 0 0 3px var(--accent),inset 0 0 0 4px rgba(255,240,236,.6)}
${T} .sheet .btn.alt{box-shadow:inset 0 0 0 1.5px ${DK};background:none;color:#7a0a1f}
${T} #acts .btn{font-size:21px;padding-left:22px;padding-right:22px}
${T} #acts .btn.alt{box-shadow:inset 0 0 0 1.5px #fbd0cc;color:#fff0ec}
${T} #acts .btn.hot{background:${AU};color:#6a0819;font-size:22px;box-shadow:inset 0 0 0 3px ${AU},inset 0 0 0 4px #a3112b}
${T} .grid{box-shadow:0 0 0 .8px ${DK}}
${T} .grid::after{content:'';position:absolute;inset:10%;z-index:3;pointer-events:none;background:${ORN} 0 0/25% 25%}
${T} .c .bg{background:${PA};box-shadow:0 0 0 .6px ${DK}}
${T} .c.sel .bg{outline:2.5px solid ${RD};outline-offset:-3px}
${T} .c .txt{letter-spacing:-.005em}
${T} .c .hint{color:#a3112b;opacity:1;font-weight:600;letter-spacing:.01em}
${T} .c.e .hint{font-family:var(--fd);font-weight:400;font-size:calc(var(--cw,70px)*.235);line-height:1.05;opacity:1;white-space:normal;left:2px;right:2px;letter-spacing:0}
${T} .c.h.has:not(.x) .txt{top:9%}${T} .c.has .hint{transition:opacity .18s .16s}${T} .c.x .hint{opacity:0;transition:none}
${T} .mk .pn{transition:opacity .3s}${T} .c.w .pn{opacity:0}
${T} .c .mk{z-index:0}
${T} .c.x .txt{color:#4f0615}
${T} .mk .gl{position:absolute;inset:0;overflow:hidden;box-shadow:0 0 0 .6px ${DK}}
${T} .mk .gl svg{position:absolute;inset:0;width:100%;height:100%}
${T} .mk .tl{transform-origin:50px 30px}
${T} .mk .cr{transform-origin:50px 24px;transform:scaleY(0)}
${T} .mk .w2{transform-origin:50px 20px}
${T} .mk .st{transform-origin:50px 0;opacity:0}
${T} .mk .pn{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
${T} .c.w::before{content:'';position:absolute;inset:3px;z-index:1;pointer-events:none;box-shadow:inset 0 0 0 2.5px ${RD}}
${T} .show{position:absolute;inset:0;z-index:8;pointer-events:none}${T} .show svg{position:absolute;left:0;top:0;overflow:visible}
${T} .panel{border-radius:4px;background:${PA};box-shadow:0 0 0 .8px ${DK},0 0 0 5px ${PA},0 0 0 5.8px ${DK},0 18px 44px rgba(90,7,23,.22);padding:24px 20px 20px}
${T} .panel label{font-size:33px}
${T} input[type=text]{border:1px solid ${DK};border-radius:4px;font-weight:500}
${T} dialog::backdrop{background:rgba(60,2,14,.62)}
${T} .sheet h2{font-size:34px;font-variant-ligatures:none}
${T} .grab{height:44px;margin-bottom:-4px;background:var(--sheet) ${wavStrip(DK)} 50% 24px/40px 12px repeat-x}
${T} .sheet.top .in{padding-bottom:32px;background:var(--sheet) ${wavStrip(DK)} 50% calc(100% - 12px)/40px 12px repeat-x;border-radius:0 0 24px 24px}
${T} #rows .n,${T} #rl li::before{color:${RD}}${T} #rows .n{font-size:27px}
${T} #rows button,${T} .item{font-weight:600}
${T} #wall button{font-weight:600}${T} #wall button:nth-child(5n+1){font-size:27px;color:${DK}}
${T} #who button,${T} .sc .th{border-radius:16px}
${T} #toast{background:#4f0615;color:#fff0ec;box-shadow:inset 0 0 0 3px #4f0615,inset 0 0 0 4px rgba(253,227,223,.5),0 8px 26px rgba(60,2,14,.4);border-radius:26px;font-weight:600}
${T} #party .in{justify-content:flex-end;gap:7px;padding-bottom:calc(16px + env(safe-area-inset-bottom))}
${T} #pdecor svg{position:absolute;left:0;top:0}
${T} #pdecor .lq{transform-origin:0 15.8px}
${T} #pt{font-family:'Mea Culpa',cursive;font-size:min(38vw,150px);line-height:.95;color:${DK}}
${T} #pt .wr{display:block;width:min(80vw,42vh,380px);height:auto;overflow:visible;margin-bottom:-12px}
${T} #pw{font-size:min(9.5vw,42px)}
${T} #pl{gap:2px;font-size:min(16.5px,2.5vh);line-height:1.3;font-weight:600;color:#5a0717}
${T} #party .btn{background:${DK};color:#fff3ef;min-height:56px;box-shadow:inset 0 0 0 3px ${DK},inset 0 0 0 4px rgba(255,240,236,.6);font-size:24px}
`,
  decor: '<div class="card"></div>',
  logo: svg(`<g transform="scale(.25)" fill="${DK}">${logoPaths}</g>`, 'viewBox="-1 -58 337.5 61" aria-hidden="true"'),
  cell(b) { const g = b.parentNode; if (g && g.clientWidth && g.clientHeight) asp = g.clientHeight / g.clientWidth; },
  thumb, mark, stamp, unmark, line, party,
  enter(o) { app = o.app; dec = o.decor; key = ''; draw(true, o.spring); ro?.disconnect(); ro = new ResizeObserver(() => draw()); for (const e of [app, app.querySelector('#grid'), app.querySelector('#board')]) if (e) ro.observe(e); },
  leave() { ro?.disconnect(); ro = null; key = ''; timers.forEach(clearTimeout); timers = []; app?.querySelector('.show')?.remove(); app = dec = null; }
});
})();
