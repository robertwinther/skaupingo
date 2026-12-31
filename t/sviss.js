/* Sviss: one grid, one typeface, one red. Marked squares are discs that join into larger figures. */
(() => {
const RED = '#e30613', INK = '#0b0b0c', PAPER = '#f7f9fa';
const LOGO = 'M293 748Q205 748 140 721Q75 694 38 641Q2 587 0 509H148Q151 545 170 570Q188 594 220 606Q251 619 292 619Q331 619 360 607Q389 596 405 576Q420 556 420 529Q420 504 406 488Q392 471 364 459Q336 448 297 438L217 419Q125 397 72 349Q19 301 19 220Q19 154 55 105Q91 55 153 28Q215 0 295 0Q376 0 436 28Q497 56 531 105Q564 154 565 219H417Q414 176 381 152Q349 128 293 128Q256 128 230 139Q204 149 190 168Q177 187 177 210Q177 236 192 253Q208 271 234 281Q260 292 292 300L356 316Q404 327 444 344Q484 362 513 388Q543 414 559 449Q575 484 575 529Q575 596 542 645Q508 694 445 721Q382 748 293 748ZM584 737V10H737V331H747L1008 10H1192L923 335L1196 737H1012L813 438L737 531V737ZM1370 737H1205L1456 10H1654L1905 737H1741L1558 176H1552ZM1360 451H1749V571H1360ZM2358 10H2512V482Q2512 562 2474 621Q2436 681 2369 714Q2301 748 2210 748Q2120 748 2052 714Q1984 681 1947 621Q1909 562 1909 482V10H2062V469Q2062 511 2081 543Q2100 576 2133 594Q2166 612 2210 612Q2255 612 2288 594Q2322 576 2340 543Q2358 511 2358 469ZM2542 737V10H2828Q2911 10 2969 41Q3028 73 3059 128Q3090 184 3090 257Q3090 329 3058 384Q3027 439 2968 470Q2909 501 2825 501H2642V378H2800Q2844 378 2873 363Q2902 347 2917 320Q2931 292 2931 257Q2931 220 2917 193Q2902 166 2873 151Q2844 136 2799 136H2695V737ZM3252 10V737H3099V10ZM3896 10V737H3763L3447 280H3441V737H3288V10H3422L3736 467H3743V10ZM4262 747Q4160 747 4082 702Q4005 657 3962 573Q3919 489 3919 375Q3919 256 3964 173Q4009 89 4086 44Q4163 0 4259 0Q4321 0 4374 18Q4427 36 4469 69Q4510 102 4537 146Q4563 191 4570 245H4414Q4407 219 4394 199Q4380 179 4361 165Q4341 151 4316 143Q4292 136 4262 136Q4206 136 4164 163Q4122 191 4098 244Q4074 297 4074 373Q4074 449 4098 502Q4121 555 4164 583Q4206 611 4263 611Q4316 611 4352 593Q4389 574 4409 540Q4429 505 4429 459L4460 464H4273V348H4577V440Q4577 536 4537 604Q4496 673 4425 710Q4354 747 4262 747ZM4929 747Q4833 747 4756 703Q4679 659 4634 576Q4589 492 4589 374Q4589 255 4634 171Q4679 87 4756 44Q4833 0 4929 0Q5026 0 5103 44Q5180 87 5225 171Q5270 255 5270 374Q5270 493 5225 576Q5180 660 5103 703Q5026 747 4929 747ZM4929 611Q4986 611 5027 584Q5069 557 5091 504Q5114 451 5114 374Q5114 297 5091 244Q5069 190 5027 163Q4986 136 4929 136Q4874 136 4832 163Q4791 190 4768 244Q4744 297 4744 374Q4744 451 4768 504Q4791 557 4832 584Q4874 611 4929 611Z', N26 = 'M7 737V627L266 387Q299 355 322 329Q344 304 356 279Q368 254 368 226Q368 193 353 170Q338 147 313 135Q289 122 256 122Q223 122 198 135Q173 149 160 174Q146 199 146 234H0Q0 163 32 110Q65 58 123 29Q182 0 258 0Q335 0 394 28Q452 55 484 104Q516 152 516 216Q516 257 500 297Q484 336 443 385Q402 435 327 502L220 606V612H526V737ZM834 747Q779 747 726 729Q674 710 633 668Q592 627 568 558Q544 490 544 390Q544 298 564 226Q585 154 624 103Q663 53 718 26Q772 0 840 0Q912 0 968 28Q1024 57 1058 105Q1092 153 1098 213H948Q939 175 910 153Q881 132 840 132Q768 132 731 194Q695 255 695 361H699Q716 329 744 306Q771 283 807 271Q843 259 882 259Q947 259 998 289Q1048 319 1077 372Q1106 425 1106 494Q1106 567 1072 625Q1037 682 976 715Q915 747 834 747ZM833 626Q869 626 897 609Q925 592 941 563Q957 534 957 498Q957 461 941 433Q925 404 897 387Q870 370 834 370Q799 370 771 387Q742 405 726 434Q710 463 710 498Q710 533 726 562Q742 592 770 609Q798 626 833 626Z', N27 = 'M7 737V627L266 387Q299 355 322 329Q344 304 356 279Q368 254 368 226Q368 193 353 170Q338 147 313 135Q289 122 256 122Q223 122 198 135Q173 149 160 174Q146 199 146 234H0Q0 163 32 110Q65 58 123 29Q182 0 258 0Q335 0 394 28Q452 55 484 104Q516 152 516 216Q516 257 500 297Q484 336 443 385Q402 435 327 502L220 606V612H526V737ZM577 737 879 141V136H527V10H1038V138L736 737Z';
const EASE = 'cubic-bezier(.16,1,.3,1)', HIT = 130; // ms from tap to contact
const DISC = `inset(${'calc(0% - 0px) '.repeat(4)}round 50% 50% 50% 50%)`;
const BIG = `inset(${'calc(-1.5% - 0px) '.repeat(4)}round 51.5% 51.5% 51.5% 51.5%)`; // the disc hits the walls 3 percent too large
const STEPS = [17, 15, 14, 13, 12, 11, 10, 9];
const JOIN = { stiffness: 620, damping: 30 };

/* ---- the figure: every vertex of the grid where two or more marked squares meet turns sharp, all others stay round ---- */
const at = (on, i, dr, dc) => { const r = (i / 5 | 0) + dr, c = i % 5 + dc; return r >= 0 && r < 5 && c >= 0 && c < 5 && on(r * 5 + c); };
function figure(on, i) {
  const n = at(on, i, -1, 0), e = at(on, i, 0, 1), s = at(on, i, 1, 0), w = at(on, i, 0, -1);
  const side = [n, e, s, w].map(v => `calc(0% - ${v ? '.6px' : '0px'})`).join(' ');
  const corner = [n || w || at(on, i, -1, -1), n || e || at(on, i, -1, 1), s || e || at(on, i, 1, 1), s || w || at(on, i, 1, -1)].map(v => v ? '0%' : '50%').join(' ');
  return `inset(${side} round ${corner})`;
}
const dot = ({ x, y }, d) => { const q = v => Math.max(0, Math.min(1 - d, v - d / 2)) * 100, l = q(x), t = q(y), z = d * 100; return `inset(${[t, 100 - z - l, 100 - z - t, l].map(v => `calc(${v.toFixed(2)}% - 0px)`).join(' ')} round 50% 50% 50% 50%)`; };

const touch = new WeakMap(), fresh = new WeakMap(), watch = new Map();
const own = new WeakSet();
/* where a left corner is round the words step inside the curve, so every letter stands on one colour */
const seat = new WeakMap();
function nudge(b, i, on, hit, still) {
  const x = on(i), cw = b.offsetWidth, m = x ? figure(on, i).split('round ')[1].split(' ') : [], tl = m[0] === '50%', bl = m[3]?.startsWith('50%'), edge = y => .5 - Math.sqrt(Math.max(0, .25 - (y - .5) ** 2));
  const lines = b.children[2].textContent.split('\n').length, fs = parseFloat(b.style.getPropertyValue('--fq')) || 12, foot = .26 + (lines * 1.05 - .2) * fs / cw;
  const dx = Math.max(0, bl && foot > .5 ? edge(foot) - .05 : 0) * cw, to = [tl ? `translate(${(.12 * cw).toFixed(1)}px,${(.045 * cw).toFixed(1)}px)` : 'translate(0px,0px)', `translate(${dx.toFixed(1)}px,${(tl && b.children[1].textContent ? .03 * cw : 0).toFixed(1)}px)`], was = seat.get(b), s = b.querySelector('.mk>.s');
  seat.set(b, to);
  [0, 1].forEach(k => { const pair = [b.children[k + 1], s?.children[k + 1]].filter(Boolean); pair.forEach(e => { if (e.style.transform !== to[k]) e.style.transform = to[k]; }); if (was && was[k] !== to[k] && !still) pair.forEach(e => SKP.spring(e, [{ transform: was[k] }, { transform: to[k] }], { ...JOIN, delay: hit ? HIT - 10 : 0 })); });
}
function draw(host, still) {
  const k = [...host.children].slice(0, 25), on = i => k[i].classList.contains('x'); if (k.length < 25) return;
  const hit = k.some(b => fresh.has(b));
  k.forEach((b, i) => {
    const z = parseFloat(b.style.getPropertyValue('--fs')) || 12; b.style.setProperty('--fq', (STEPS.find(v => v <= z) || z) + 'px'); // a few sizes, not twenty-five
    nudge(b, i, on, hit, still);
    const s = b.querySelector('.mk>.s'); if (!s || !on(i)) return;
    const [h, t] = [s.children[1], s.children[2]], H = b.children[1].textContent, X = b.children[2].textContent;
    if (h.textContent !== H) h.textContent = H; if (t.textContent !== X) t.textContent = X;
    const to = figure(on, i), from = s.dataset.f; if (from === to) return; s.dataset.f = to; s.style.clipPath = to;
    const f = fresh.get(b);
    if (f) { fresh.delete(b); if (!SKP.calm) { s.animate([{ clipPath: dot(f, .2) }, { clipPath: dot(f, .26), offset: .3, easing: 'cubic-bezier(.55,0,.8,.55)' }, { clipPath: BIG }], { duration: HIT }); SKP.spring(s, [{ clipPath: BIG }, { clipPath: to }], { ...JOIN, delay: HIT }).effect.updateTiming({ fill: 'none' }); } }
    else if (from && !still) SKP.spring(s, [{ clipPath: from }, { clipPath: to }], { ...JOIN, delay: hit ? HIT - 10 : 0 });
  });
}
function follow(host) {
  if (watch.has(host)) return;
  const o = new MutationObserver(() => draw(host)); o.observe(host, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] }); watch.set(host, o);
}

/* ---- the hour hand between the two years: leans 45 degrees at 22:30, stands upright from midnight on ---- */
let hand = null, app = null, decor = null, timer = 0, size = null, lean = 0;
const angle = () => { const h = (Date.now() + (window.SKP_OFFSET || 0) - Date.UTC(2027, 0, 1)) / 36e5; return Math.max(-45, Math.min(0, h * 30)); };
function turn(from) { if (!hand) return; const a = angle(), was = from ?? lean; lean = a; hand.style.transform = `rotate(${a.toFixed(2)}deg)`; if (Math.abs(was - a) > .05) SKP.spring(hand, [{ transform: `rotate(${was}deg)` }, { transform: `rotate(${a}deg)` }], from == null ? { stiffness: 700, damping: 18 } : { stiffness: 90, damping: 13, delay: 180 }); }
function measure() {
  if (!app || !decor) return; const g = app.querySelector('.grid'), b = g?.parentNode, l = app.querySelector('.logo'); if (!b || !b.offsetHeight) return;
  decor.style.setProperty('--gt', b.offsetTop + g.offsetTop + 'px'); decor.style.setProperty('--lb', l.offsetTop + l.offsetHeight + 'px');
  decor.style.setProperty('--gx', app.offsetLeft + b.offsetLeft + g.offsetLeft + 'px'); decor.style.setProperty('--gw', g.offsetWidth + 'px');
  if (b.offsetTop + g.offsetTop - l.offsetTop - l.offsetHeight < 60) decor.dataset.small = ''; else delete decor.dataset.small;
}
const svg = (w, h, d, c = '') => `<svg class="${c}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}"/></svg>`;

const pic = (x, y, a, b, c, d, f = RED, m = 27, r = m / 2) => `<path fill="${f}" d="M${x + a * r} ${y}H${x + m - b * r}${b ? `a${r} ${r} 0 0 1 ${r} ${r}` : ''}V${y + m - c * r}${c ? `a${r} ${r} 0 0 1 ${-r} ${r}` : ''}H${x + d * r}${d ? `a${r} ${r} 0 0 1 ${-r} ${-r}` : ''}V${y + a * r}${a ? `a${r} ${r} 0 0 1 ${r} ${-r}` : ''}Z"/>`;
const THUMB = `<rect width="124" height="158" fill="${PAPER}"/><g fill="${INK}"><path transform="translate(8 9) scale(.02049)" d="${LOGO}"/><path transform="translate(8 30) scale(.0368)" d="${N26}"/><path transform="translate(77.800 30) scale(.0368)" d="${N27}"/>${[63, 90, 117, 144].map(y => `<path d="M8 ${y}h108v.7H8z"/>`).join('')}</g><path d="M70.500 57.100h-4.800L50 41.400l2.600-2.600Z" fill="${RED}"/>`
  + pic(8, 63, 1, 1, 0, 0) + pic(8, 90, 0, 0, 0, 1) + pic(35, 90, 0, 1, 0, 0) + pic(62, 117, 0, 1, 1, 0) + pic(35, 117, 0, 0, 0, 1) + pic(89, 63, 1, 1, 1, 1);

const css = `
[data-t=sviss]{--bg:${PAPER};--ink:${INK};--red:${RED};--accent:${RED};--accent-ink:#fff;--btn:${INK};--btn-ink:#fff;--alt:transparent;--alt-ink:${INK};--sheet:#fff;--sheet-ink:${INK};--sheet-dim:#5a6066;--field:transparent;--field-ink:${INK};--line:${INK};--fd:'Inter Tight',Helvetica,Arial,sans-serif;--ft:'Inter Tight',Helvetica,Arial,sans-serif;--r:0px;--pad:12px;--gap:0px;--party:${RED};--party-ink:#fff;--cell-weight:600}
[data-t=sviss] #top{height:40px}
[data-t=sviss] .pill{background:none;padding:0;font-weight:600;font-size:15px;letter-spacing:-.01em;border-radius:0}
[data-t=sviss] #styleb svg{display:none}
[data-t=sviss] #styleb{justify-content:flex-start}
[data-t=sviss] #menub{justify-content:flex-end}
[data-t=sviss] #menub svg{width:28px;height:28px;stroke-linecap:butt;stroke-width:1.7;margin-right:-4.6px}
[data-t=sviss] #tag{background:none;color:var(--ink);padding:0;font-weight:600;font-size:15px;letter-spacing:-.01em}
[data-t=sviss] .logo{display:block;visibility:visible!important;opacity:1;position:relative;height:auto;width:auto;margin:4px 0 0;font-size:0;line-height:0;color:var(--ink)}
[data-t=sviss] [data-small] #tag,[data-t=sviss] [data-small]~#app #tag{display:none}
[data-t=sviss] .logo svg{display:block;width:100%;height:auto;fill:currentColor;overflow:visible}

[data-t=sviss] .board{align-items:flex-end;margin:0 -5px}
[data-t=sviss] #cg .board{width:calc(100% + 10px)}
[data-t=sviss] .c:nth-child(5n+1) .bg{left:5px}
[data-t=sviss] .c:nth-child(5n) .bg{right:5px}
[data-t=sviss] .grid::before{content:'';position:absolute;inset:0 0 -1px;pointer-events:none;background:repeating-linear-gradient(90deg,rgba(10,10,10,.17) 0 1px,transparent 1px 20%);clip-path:inset(0 0 0 3px)}
[data-t=sviss] .grid::after{content:'';position:absolute;left:5px;right:5px;bottom:-1px;height:1px;background:var(--ink)}
[data-t=sviss] .c{text-align:left}
[data-t=sviss] .c .bg{border-top:1px solid var(--ink);transform-origin:0 0}
[data-t=sviss] .c .txt,[data-t=sviss] .c .t{position:absolute;inset:auto;left:5px;top:calc(var(--cw)*.26);display:block;font-family:var(--ft);font-weight:600;font-size:var(--fq,var(--fs,12px));line-height:1.05;letter-spacing:-.02em;white-space:pre;text-align:left;max-width:100%;padding-right:4px;overflow-x:clip}
[data-t=sviss] .c .hint,[data-t=sviss] .c.e .hint,[data-t=sviss] .c .h{position:absolute;display:block;inset:auto;left:5px;top:calc(var(--cw)*.085);font-size:max(9px,calc(var(--cw)*.132));font-weight:500;line-height:1;letter-spacing:-.01em;opacity:1;white-space:nowrap}
[data-t=sviss] .c.sel .bg{outline:0;border-top:6px solid var(--red)}
[data-t=sviss] .c .s{position:absolute;inset:0;background:var(--red);color:#fff;box-shadow:0 0 0 6px var(--red);clip-path:inset(0 round 50%)}
[data-t=sviss] .c .k{position:absolute;inset:-6px;background:var(--ink);clip-path:inset(50% 50% 50% 50%);transition:clip-path .28s ${EASE}}
[data-t=sviss] .c.w .k{clip-path:inset(0% 0% 0% 0%);transition-delay:.5s}
[data-t=sviss] .c.w .s{background:var(--ink);box-shadow:0 0 0 6px var(--ink);transition:background-color 0s 1.9s,box-shadow 0s 1.9s}
[data-t=sviss] .c .ob{right:4px;top:4px;background:var(--ink);box-shadow:0 0 0 2px #fff;font-family:var(--ft);font-weight:700}
[data-t=sviss] .slash{position:absolute;background:var(--ink);transform-origin:0 50%}
[data-t=sviss] .c .txt,[data-t=sviss] .c .hint,[data-t=sviss] .logo,[data-t=sviss] .y{transition:color .3s}
[data-t=sviss] .c:not(.w) .s{transition:background-color .3s,box-shadow .3s}
[data-t=sviss] .c .bg,[data-t=sviss] .grid::after{transition:opacity .3s}
[data-t=sviss][data-cut] .logo,[data-t=sviss] [data-cut] .logo,[data-t=sviss] [data-cut] .y,[data-t=sviss] [data-cut] .c:not(.w) .txt,[data-t=sviss] [data-cut] .c:not(.w) .hint{color:#c3c9cd;transition:none}
[data-t=sviss] [data-cut] .c:not(.w) .s{background:#c3c9cd;box-shadow:0 0 0 6px #c3c9cd;transition:none}
[data-t=sviss] [data-cut] .c .bg,[data-t=sviss] [data-cut] .grid::after{opacity:.2;transition:none}
[data-t=sviss] [data-cut] .hand{background:#c3c9cd}

[data-t=sviss] .y{--w:calc(var(--gw,min(100vw - 14px,546px)) - 10px);--top:calc(var(--lb,calc(50px + var(--w)*.145)) + 14px);--h:clamp(0px,calc(var(--gt,calc(100dvh - 82px - env(safe-area-inset-bottom) - var(--w) - 10px)) - 11px - var(--top)),calc(var(--w)*.25));position:absolute;left:calc(var(--gx,7px) + 5px);width:var(--w);height:var(--h);top:calc(var(--gt,calc(100dvh - 82px - env(safe-area-inset-bottom) - var(--w) - 10px)) - 11px - var(--h));color:var(--ink);clip-path:inset(-60vh -50vw -1.5px -50vw)}
[data-t=sviss] .y svg{position:absolute;top:0;fill:currentColor;overflow:visible}
[data-t=sviss] .y .a{left:min(0px,calc((var(--w) - var(--h)*3.85)/2));height:calc(var(--h)*1.0136)}
[data-t=sviss] .y .b{right:min(0px,calc((var(--w) - var(--h)*3.85)/2));height:var(--h)}
[data-t=sviss] .hand{position:absolute;bottom:0;right:calc(var(--h)*1.62 + min(0px,(var(--w) - var(--h)*3.85)/2));width:calc(var(--h)*.13);height:calc(var(--h)*1.06);background:var(--red);box-shadow:0 0 0 calc(var(--h)*.04) var(--bg);transform-origin:50% 100%;transform:rotate(-45deg)}
[data-t=sviss] [data-small] .y{--h:20px;--w:75px;top:calc(env(safe-area-inset-top) + 16px);left:calc(var(--gx,7px) + 5px + var(--gw)*.4)}

[data-t=sviss] #bar{min-height:72px;padding-top:12px;align-items:flex-start;gap:16px}
[data-t=sviss] #msg{font-size:15px;line-height:1.18;font-weight:500;letter-spacing:-.01em;text-align:left}
[data-t=sviss] #msg b{font-weight:700}
[data-t=sviss] #msg .num{font-size:30px;font-weight:700;letter-spacing:-.045em;line-height:.9;margin:1px 0 6px -1px}
[data-t=sviss] .btn{font-weight:600;font-size:17px;letter-spacing:-.02em;text-align:left;padding:8px 14px}
[data-t=sviss] #acts{gap:0}
[data-t=sviss] #acts .btn{font-size:17px;min-height:50px;min-width:calc((min(100vw,560px) - 24px)/5)}
[data-t=sviss] #acts .btn.alt{box-shadow:inset 0 0 0 1px var(--ink)}
[data-t=sviss] #acts .btn.hot{font-size:21px;font-weight:700;letter-spacing:-.035em;min-height:58px;transform-origin:100% 50%}

[data-t=sviss] .panel{left:5px;right:5px;bottom:0;width:auto;background:var(--red);color:#fff;border-radius:0;box-shadow:none;text-align:left;padding:14px;gap:0;aspect-ratio:.973;border-radius:0 50% 0 0;align-content:start;grid-template-rows:auto auto auto 1fr}
[data-t=sviss] .panel label,[data-t=sviss] .panel p{font-size:min(13vw,54px);font-weight:700;letter-spacing:-.045em;line-height:.95;margin:0 0 min(5vw,24px) -2px;width:5.4em}
[data-t=sviss] .panel p{font-size:28px}
[data-t=sviss][data-phase=join] .grid,[data-t=sviss][data-phase=new] .grid{opacity:0}
[data-t=sviss] input[type=text]{border:0;border-bottom:2px solid currentColor;padding:0;font-weight:600;font-size:24px;letter-spacing:-.03em;border-radius:0}
[data-t=sviss] input[type=text]:focus-visible{outline:0;border-bottom-width:4px}
[data-t=sviss] .panel input[type=text]{color:#fff}
[data-t=sviss] .panel input::placeholder{opacity:.85}
[data-t=sviss] .panel .btn{background:var(--ink);color:#fff;margin-top:14px;min-height:58px;font-size:20px}
[data-t=sviss] .panel .link{justify-self:start;align-self:end;margin-bottom:-6px}

[data-t=sviss] .sheet .in,[data-t=sviss] .grab,[data-t=sviss] .sheet.top .in{border-radius:0}
[data-t=sviss] .sheet .in{padding-left:12px;padding-right:12px}
[data-t=sviss] .grab{margin-left:-12px;margin-right:-12px}
[data-t=sviss] .grab::after{border-radius:0;width:36px;height:3px;left:12px;margin:0;opacity:1;top:12px}
[data-t=sviss] .sheet h2{font-weight:700;font-size:40px;letter-spacing:-.04em;line-height:.95;margin-left:-2px}
[data-t=sviss] .hd span{font-weight:500;font-size:15px}
[data-t=sviss] .sheet .btn.alt{background:none;box-shadow:inset 0 0 0 1px var(--ink)}
[data-t=sviss] .item,[data-t=sviss] #rows button{font-weight:600;font-size:19px;letter-spacing:-.02em}
[data-t=sviss] .sheet .in{gap:14px}
[data-t=sviss] .item{border-bottom:0;border-top:1px solid var(--ink);margin-top:-14px}
[data-t=sviss] .item:last-child{border-top:1px solid var(--ink)}
[data-t=sviss] #rows button{border-bottom:0;border-top:1px solid var(--ink);align-items:baseline;padding-top:13px;gap:0}
[data-t=sviss] #rows .n{font-weight:600;font-size:19px;text-align:left;width:20%;font-variant-numeric:tabular-nums}
[data-t=sviss] #rows .b .v{border-radius:0;padding:3px 8px;font-weight:600}
[data-t=sviss] #ch,[data-t=sviss] #chp,[data-t=sviss] #share p{text-align:left}
[data-t=sviss] #rl li{border-bottom:0;border-top:1px solid var(--ink);padding:9px 0 12px 20%;font-weight:500;letter-spacing:-.01em;line-height:1.3}
[data-t=sviss] #rl li::before{left:0;top:9px;font-size:16px;font-weight:600;line-height:1.3}
[data-t=sviss] #wall{justify-content:flex-start;gap:0 14px;align-items:baseline}
[data-t=sviss] #wall button,[data-t=sviss] #wall button:nth-child(5n+1),[data-t=sviss] #wall button:nth-child(7n+3){font-weight:600;font-size:19px;letter-spacing:-.025em}
[data-t=sviss] #who{gap:0}
[data-t=sviss] #who button{background:none;border-top:1px solid var(--ink);text-align:left;font-weight:600}
[data-t=sviss] #slist{margin:0 -12px;padding:8px 12px 10px}
[data-t=sviss] .sc{justify-items:start;font-weight:600}
[data-t=sviss] .sc .th{border-radius:0;box-shadow:0 0 0 1px var(--ink)}
[data-t=sviss] .sc[aria-pressed=true] .th{box-shadow:0 0 0 4px var(--red)}
[data-t=sviss] #qr{border-radius:0;margin:0;padding:0}
[data-t=sviss] #toast{border-radius:0;background:var(--ink);text-align:left;font-weight:600;font-size:16px;letter-spacing:-.01em;box-shadow:none;left:12px;right:12px}

[data-t=sviss] #party{--f:min(30vh,50vw,320px)}
[data-t=sviss] #party .in{max-width:none;align-items:stretch;justify-content:flex-end;text-align:left;gap:0;padding:14px 12px calc(12px + env(safe-area-inset-bottom)) calc(var(--f)*1.01 + 8px)}
[data-t=sviss] #pt{position:absolute;left:calc(var(--f)*.26);top:50%;height:0;width:calc(var(--f)*.73);display:flex;align-items:center;justify-content:center;font-size:var(--f);font-weight:700;letter-spacing:-.055em;line-height:.73;white-space:nowrap}
[data-t=sviss] #pt span{display:block;writing-mode:vertical-rl;rotate:180deg}
[data-t=sviss] #pw{font-size:min(8vw,40px);font-weight:700;letter-spacing:-.035em;line-height:.98;margin:0 0 auto -1px}
[data-t=sviss] #pl{gap:0;font-size:min(4.2vw,20px);font-weight:600;letter-spacing:-.02em;line-height:1.1}
[data-t=sviss] #pl li{text-indent:-.42em;border-top:1px solid #fff;padding:7px 0 14px}
[data-t=sviss] #pb{margin:8px 0 0;max-width:none}
[data-t=sviss] #party .btn{font-size:18px;min-height:58px;padding:8px 12px}
[data-t=sviss] .pr{--s:max(100vw,min(97vh,163vw));position:absolute;top:0;bottom:0;left:calc((100vw - var(--s))/2);display:flex;color:#fff;font:700 min(116vh,195vw)/1 var(--fd)}
[data-t=sviss] .pr i{flex:none;width:var(--s);height:100%;display:flex;align-items:center;justify-content:center;font-style:normal}
[data-t=sviss] .od{position:absolute;inset:0;background:var(--ink);color:#fff;font:700 min(86vw,62vh)/1 var(--fd);display:grid;grid-template:1fr 1fr/1fr 1fr;transform:translateY(-101%)}
[data-t=sviss] .od i{position:relative;overflow:hidden;font-style:normal}
[data-t=sviss] .od b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700}
[data-t=sviss] .od b+b{top:100%;bottom:-100%}
[data-t=sviss] .od u{position:absolute;inset:0;text-decoration:none}
`;

/* the engine may measure words before the typeface is in; when it lands, ask for a fresh fit */
const theme = { fit: { w: .885, h: .68 } };
const refit = () => { theme.fit.h = Math.max(.61, theme.fit.h - .015); SKP._?.paint?.(); measure(); };

SKP.theme(Object.assign(theme, {
  id: 'sviss', name: 'Sviss', bar: PAPER, fonts: 'family=Inter+Tight:wght@500;600;700',
  ratio: 1, ratioMin: 1, css,
  logo: svg(5270, 748, LOGO),
  decor: `<div class="y">${svg(1106, 747, N26, 'a')}${svg(1038, 737, N27, 'b')}<b class="hand"></b></div>`,
  thumb: `<svg viewBox="0 0 124 158">${THUMB}</svg>`,

  cell(b, { i }) {
    if (!own.has(b)) { own.add(b); b.addEventListener('pointerdown', e => { const r = b.getBoundingClientRect(); touch.set(b, { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }); }, { passive: true }); }
    if (!i) follow(b.parentNode);
  },
  mark: () => '<span class="s"><span class="k"></span><span class="h"></span><span class="t"></span></span>',

  stamp(b, { i, mk, fx, spring, sfx, wait, calm, grid }) {
    const p = touch.get(b) || { x: .5, y: .5 }; touch.delete(b); fresh.set(b, p);
    sfx.noise({ t: .018, vol: .22, f: 3200, type: 'bandpass', q: 1.2 });
    sfx.tone({ f: 118, to: 44, t: .15, vol: .34, at: HIT / 1000 }); sfx.noise({ t: .03, vol: .2, f: 700, at: HIT / 1000 });
    if (calm) return;
    if (hand) spring(hand, [{ transform: `rotate(${lean - 7}deg)` }, { transform: `rotate(${lean}deg)` }], { stiffness: 500, damping: 13, delay: HIT }).effect.updateTiming({ fill: 'none' });
    const k = grid.children, r = i / 5 | 0, c = i % 5; // the blow pushes the words around it outward
    for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { const R = r + y, C = c + x; if (!x && !y || R < 0 || R > 4 || C < 0 || C > 4) continue; const n = k[R * 5 + C]; if (n.classList.contains('x')) continue; for (const q of [n.children[1], n.children[2]]) spring(q, [{ transform: `translate(${x * 5}px,${y * 5}px)` }, { transform: 'none' }], { stiffness: 480, damping: 17, delay: HIT }).effect.updateTiming({ fill: 'none' }); }
    wait(HIT).then(() => fx.shake(grid, 2));
  },

  unmark(b, { mk, sfx, calm }) {
    const s = mk.firstElementChild; if (!s) return; const p = touch.get(b) || { x: .5, y: .5 }; touch.delete(b);
    sfx.tone({ f: 58, to: 120, t: .11, vol: .16 }); sfx.noise({ t: .016, vol: .2, f: 2600, type: 'bandpass', q: 1.2, at: .2 });
    const from = getComputedStyle(s).clipPath, end = dot(p, .24), none = dot(p, .002);
    return s.animate([{ clipPath: s.dataset.f || from, easing: 'cubic-bezier(.3,0,.3,1)' }, { clipPath: DISC, offset: .34, easing: 'cubic-bezier(.6,0,.4,1)' }, { clipPath: end, offset: .86 }, { clipPath: none }], { duration: calm ? 1 : 300, fill: 'forwards' }).finished;
  },

  line(cells, { grid, board, spring, sfx, fx, wait, calm }) {
    if (calm) return;
    const box = c => ({ x: grid.offsetLeft + c.offsetLeft + c.offsetWidth / 2, y: grid.offsetTop + c.offsetTop + c.offsetHeight / 2 });
    const a = box(cells[0]), z = box(cells[3]), cw = cells[0].offsetWidth, dx = Math.sign(z.x - a.x), dy = Math.sign(z.y - a.y), rad = Math.atan2(z.y - a.y, z.x - a.x), th = cw * .42, far = 900;
    const scope = [app, decor, board].filter(Boolean); scope.forEach(e => e.dataset.cut = '');
    /* the bar runs from edge to edge under the words; inside the four squares it is cut out of the red */
    const bar = document.createElement('span'); bar.className = 'slash'; bar.style.cssText = `left:${a.x - Math.cos(rad) * far}px;top:${a.y - Math.sin(rad) * far - th / 2}px;width:${far * 2 + 300}px;height:${th}px`; board.insertBefore(bar, grid);
    const rot = `rotate(${rad}rad) `, T = 1250, run = 200;
    bar.animate([{ transform: rot + 'scaleX(.42)', easing: 'cubic-bezier(.5,0,.2,1)' }, { transform: rot + 'scaleX(1)', offset: run / T }, { transform: rot + 'scale(1,1)', offset: .66, easing: 'cubic-bezier(.7,0,.2,1)' }, { transform: rot + 'scale(1,0)' }], { duration: T * .82, fill: 'both' }).finished.finally(() => bar.remove());
    const W = cw + 12, m = W / 2, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; // .k is 6px larger than the square on every side
    const band = (from, to, t) => { const q = (s, n) => `${(m + ux * s - uy * n).toFixed(1)}px ${(m + uy * s + ux * n).toFixed(1)}px`; return `polygon(${q(from, -t)},${q(to, -t)},${q(to, t)},${q(from, t)})`; };
    cells.forEach((c, n) => { const k = c.querySelector('.k'); if (!k) return; const h = th / 2, R = W; k.animate([{ clipPath: band(-R, -R, h), easing: 'cubic-bezier(.4,0,.4,1)' }, { clipPath: band(-R, R, h), offset: .1 }, { clipPath: band(-R, R, h), offset: .5, easing: 'cubic-bezier(.7,0,.2,1)' }, { clipPath: band(-R, R, R), offset: .72 }, { clipPath: band(-R, R, R) }], { duration: T, delay: 60 + n * 28, fill: 'backwards' }); });
    sfx.tone({ f: 84, to: 36, t: .28, vol: .4, at: .12 }); sfx.noise({ t: .04, vol: .25, f: 1200, at: .12 }); sfx.tone({ f: 70, to: 40, t: .2, vol: .3, at: .82 });
    wait(150).then(() => fx.shake(board, 5));
    wait(1020).then(() => scope.forEach(e => delete e.dataset.cut));
  },

  enter(o) {
    app = o.app; decor = o.decor; hand = decor.querySelector('.hand'); lean = angle(); measure();
    size = new ResizeObserver(measure); size.observe(app); const b = app.querySelector('.board'); if (b) size.observe(b);
    o.spring(decor.querySelector('.a'), [{ transform: 'translateX(-14%)' }, { transform: 'none' }], { stiffness: 170, damping: 21, delay: 60 });
    o.spring(decor.querySelector('.b'), [{ transform: 'translateX(14%)' }, { transform: 'none' }], { stiffness: 170, damping: 21, delay: 60 });
    document.fonts?.addEventListener?.('loadingdone', refit);
    turn(45); clearInterval(timer); timer = setInterval(() => turn(), 30000);
  },
  leave() { clearInterval(timer); document.fonts?.removeEventListener?.('loadingdone', refit); size?.disconnect(); watch.forEach(o => o.disconnect()); watch.clear(); if (decor) { delete decor.dataset.small; delete decor.dataset.cut; } if (app) delete app.dataset.cut; hand = null; },

  party({ spring, sfx, root, decor: d, calm }) {
    const pt = root.querySelector('#pt'), title = pt.textContent, rest = [root.querySelector('#pw'), ...root.querySelectorAll('#pl li'), root.querySelector('#pb')].filter(Boolean);
    if (rest[0]) rest[0].textContent = rest[0].textContent.replace(/(\d\.) /, '$1\u00a0');
    pt.innerHTML = '<span></span>'; pt.firstChild.textContent = title; if (calm) return;
    [pt, ...rest].forEach(e => e.getAnimations().forEach(a => a.cancel()));
    const L = [...title], n = L.length, step = 155, t0 = 140, tB = t0 + n * step + 80, tC = tB + 420, tD = tC + 480;
    const thump = (at, v = .4) => { sfx.tone({ f: 96, to: 38, t: .2, vol: v, at: at / 1000 }); sfx.noise({ t: .025, vol: v * .5, f: 1500, at: at / 1000 }); };
    d.innerHTML = '<div class="pr"></div><div class="od"><i><b>2</b></i><i><b>0</b></i><i><b>2</b></i><i><u><b>6</b><b>7</b></u></i></div>';
    const [pr, od] = d.children, roll = od.querySelector('u'); pr.append(...L.map(c => Object.assign(document.createElement('i'), { textContent: c })));
    /* one letter per beat */
    const T = n * step, k = []; L.forEach((c, i) => { k.push({ transform: `translateX(calc(var(--s)*${i ? -(i - 1) : 1}))`, offset: i * step / T, easing: 'cubic-bezier(.6,0,.1,1)' }, { transform: `translateX(calc(var(--s)*${-i}))`, offset: (i * step + 125) / T }); thump(t0 + i * step + 70, .26); });
    k.push({ transform: `translateX(calc(var(--s)*${-(n - 1)}))`, offset: 1 }); pr.animate(k, { duration: T, delay: t0, fill: 'both' });
    pr.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, delay: tB + 420, fill: 'forwards' });
    /* the year turns */
    spring(od, [{ transform: 'translateY(101%)' }, { transform: 'none' }], { stiffness: 330, damping: 36, delay: tB, keep: true }); thump(tB + 170);
    roll.animate([{ transform: 'none' }, { transform: 'translateY(7%)' }], { duration: 130, delay: tC - 130, easing: 'cubic-bezier(.3,0,.3,1)', fill: 'forwards' });
    spring(roll, [{ transform: 'translateY(7%)' }, { transform: 'translateY(-100%)' }], { stiffness: 380, damping: 27 , delay: tC }).effect.updateTiming({ fill: 'forwards' }); thump(tC + 110, .5);
    od.animate([{ transform: 'none' }, { transform: 'translateY(-101%)' }], { duration: 400, delay: tD, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
    /* the poster is set */
    spring(pt, [{ transform: 'translateY(130vh)' }, { transform: 'none' }], { stiffness: 210, damping: 23, delay: tD + 60 }); thump(tD + 260, .5);
    rest.forEach((e, i) => { spring(e, [{ transform: 'translateX(110vw)' }, { transform: 'none' }], { stiffness: 260, damping: 27, delay: tD + 180 + i * 55 }); });
  }
}));
})();
