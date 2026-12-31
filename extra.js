/* your own face on the screen, and the prize ceremony. Used by the phones and by the big screen (skjar.html) */
(() => { const S = window.SKP, X = S._, AV = window.SKP_AV, $ = i => document.getElementById(i), BOARD = !!window.SKP_BOARD, END = 'leikslok01', AUTO = Date.UTC(2026, 11, 31, 23, 45);
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
const HUES = ['#f2c14e', '#f59bbd', '#6ec6a6', '#7db6e8', '#ffffff', '#b79ceb'];
function face(d, cls = '', tag = 'span') { const f = AV.face(d.av, cls, tag); if (f) return f; const e = el(tag, { className: 'fc lt ' + cls, textContent: [...d.name][0].toUpperCase() }); e.style.setProperty('--b', HUES[d.seed % HUES.length]); return e; }
const hue = d => AV.all[d.av]?.bg || HUES[d.seed % HUES.length];
const players = () => X.ranked().filter(d => X.filled(d) || X.count(d) || d === X.me);
const score = d => (X.wins(d).length ? 'Bingó, ' : '') + X.pts(d) + ' stig';

/* ---------- your face ---------- */
let fk = '', had = 0;
function mine() { const me = X.me, b = $('bar'); if (me?.bingo && !X.wins(me).length) { me.bingo = 0; me.rev = Math.max(me.rev + 1, X.now()); X.store.set(X.room + ':me', me); X.send(me); } if (!me) { $('myf')?.remove(); fk = ''; return; }
  const k = me.id + me.av + me.name, c = X.count(me); if (k !== fk || !$('myf')) { $('myf')?.remove(); const f = face(me, 'live', 'button'); f.type = 'button'; f.id = 'myf'; f.setAttribute('aria-label', me.name + ', sjá stöðuna'); f.onclick = () => { AV.shout(f, 700); X.openRank(); }; b.prepend(f); fk = k; had = c; }
  if (c > had) { const f = $('myf'); AV.shout(f, 900); if (!S.calm) f.animate([{ transform: 'none' }, { transform: 'translateY(-12px) rotate(-8deg)', offset: .3 }, { transform: 'rotate(5deg)', offset: .6 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }); } had = c; }

/* ---------- the end ---------- */
const ended = () => { const e = X.peers.get(END); if (e) return e.bingo; const t = X.now(); return !X.practice && t >= AUTO && t < AUTO + 72e4 && X.everyone().some(X.count) ? 1 : 0; };
const key = () => X.room + (BOARD ? ':endb' : ':end');
let playing = 0;
function ceremony() { document.querySelectorAll('dialog[open]').forEach(d => d.close()); let d = $('cer'); if (!d) { d = el('dialog', { id: 'cer' }); document.body.append(d); d.addEventListener('close', () => { S.fx.clear(); if ($('fx').parentNode === d) document.body.append($('fx')); }); }
  const run = ++playing, all = players(), top = all.slice(0, 3), me = X.me, any = all.some(p => X.count(p)), first = all.filter(p => X.place(p) === 1), calm = S.calm;
  const h = el('h2', { textContent: '\u00a0' }), pod = el('div', { className: 'pod' });
  const slot = i => { const p = top[i]; if (!p) return el('div'); const n = X.place(p), hd = el('div', { className: 'hd' }, face(p, 'live')), bl = el('div', { className: 'bl' }, el('b', { textContent: p.name }), el('i', { textContent: n }), el('span', { textContent: score(p) })); bl.style.setProperty('--b', hue(p)); return el('div', { className: 'p' + (i + 1) }, hd, bl); };
  const cols = [slot(1), slot(0), slot(2)]; pod.append(...cols);
  const rest = all.slice(3), ol = el('ol', { hidden: !rest.length }, ...rest.map(p => el('li', { className: p === me ? 'me' : '' }, el('i', { textContent: X.place(p) }), face(p), el('span', { className: 't', textContent: p.name }), el('span', { className: 'v', textContent: score(p) }))));
  d.replaceChildren(el('div', { className: 'cin' }, h, pod, ol, el('button', { type: 'button', className: 'ok', textContent: 'Loka', onclick: () => { playing++; d.close(); } }))); d.append($('fx')); d.showModal(); document.activeElement?.blur?.();
  const title = !any ? 'Enginn náði reit!' : me && !BOARD ? X.place(me) === 1 ? 'Þú vannst!' : 'Þú lentir í ' + X.place(me) + '. sæti' : first.length > 3 ? 'Jafntefli!' : first.map(p => p.name).join(' og ') + (first.length > 1 ? ' unnu!' : ' vann!');
  const on = () => run === playing && d.open, step = [[2, 500], [0, 1500], [1, 2700]];
  if (calm) { h.textContent = title; return; }
  cols.forEach(c => { if (c.firstChild) c.style.visibility = 'hidden'; }); ol.style.visibility = 'hidden';
  for (const [i, t] of step) setTimeout(() => { const c = cols[i]; if (!on() || !c.firstChild) return; c.style.visibility = ''; S.spring(c.lastChild, [{ transform: 'scaleY(0)' }, { transform: 'none' }], { stiffness: 240, damping: 17 }); const f = c.firstChild; S.spring(f, [{ transform: 'translateY(-70vh) rotate(-20deg)' }, { transform: 'none' }], { stiffness: 190, damping: 17, delay: 130 }); setTimeout(() => AV.shout(f.firstChild, i === 1 ? 0 : 1100), 330); S.sfx.tone({ f: [440, 660, 330][i], to: [560, 990, 420][i], t: .22, vol: .14, type: 'triangle' });
    if (i === 1) { h.textContent = title; S.spring(h, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { stiffness: 260, damping: 14 }); ol.style.visibility = ''; ol.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); S.sfx.fanfare(); S.haptic([60, 40, 60, 40, 200]);
      f.firstChild.firstChild?.animate?.([{ transform: 'rotate(-6deg)' }, { transform: 'rotate(6deg) translateY(-4%)' }], { duration: 320, iterations: 40, direction: 'alternate', easing: 'ease-in-out' });
      for (const w of [0, 700, 1600]) setTimeout(() => { if (on()) S.fx.confetti({ colors: ['#fff', '#ffd23f', '#161214', '#f8bfcf', '#7db6e8'], n: 80 }); }, w); } }, t); }

let btn;
function paint() { if (!BOARD) mine(); const t = ended(), d = $('cer');
  if (!btn) { btn = el('button', { type: 'button', className: 'btn', textContent: 'Verðlaunaafhending', onclick: ceremony }); $('rank').querySelector('.in').append(btn); } btn.hidden = !t;
  if (t && (X.me || BOARD) && X.store.get(key()) !== t) { X.store.set(key(), t); setTimeout(ceremony, 250); }
  if (!t && d?.open) d.close(); if (!t && X.store.get(key())) X.store.set(key(), 0); window.SKP_B?.paint(); }
window.SKP_X = { paint, face, hue, players, score, ended, ceremony, END, el }; setInterval(paint, 4000); paint();
if ($('m-tv')) $('m-tv').onclick = () => window.open(location.pathname.replace(/[^/]*$/, '') + 'skjar.html#' + X.room, '_blank');
if ($('m-rank')) $('m-rank').onclick = async () => { await X.shut($('menu')); X.openRank(); };
/* a phone that has the page open fetches a new version by itself, when nobody is typing or celebrating */
const fresh = async () => { if (!window.SKP_V || document.visibilityState !== 'visible') return; try { const v = (await (await fetch(location.pathname + '?t=' + Date.now(), { cache: 'no-store' })).text()).match(/SKP_V="(\w+)"/)?.[1]; const go = () => { if (document.querySelector('dialog[open]') || document.activeElement?.tagName === 'INPUT' && document.activeElement.value) return setTimeout(go, 5000); location.reload(); }; if (v && v !== window.SKP_V && X.store.get('v') !== v) { X.store.set('v', v); go(); } } catch {} };
setInterval(fresh, 120000); document.addEventListener('visibilitychange', fresh);
/* fills only the empty squares with likely things that are not on the card yet. What people wrote is never touched */
const LIKELY = ['Kristrún Frosta', 'Inga Sæland', 'Þorgerður Katrín', 'Sigmundur Davíð', 'Snorri Másson', 'Miðflokkurinn', 'Halla Tómasdóttir', 'Björn Skúlason', 'Hildur borgarstjóri', 'Já-fólkið', 'Almyrkvinn', 'Hótelverð í almyrkva', 'Eurovision án Íslands', 'HM í Bandaríkjunum', 'Hvalveiðar', 'Kílómetragjaldið', 'Tenerife', 'Stýrivextir 8%', 'Verðbólgan', 'Borgarlínan', 'Gervigreindarslor', 'ChatGPT svarar öllu', 'Minkarnir sem sluppu', 'Epstein-skjölin', 'Trump og Grænland', 'Símafrí í skólum', 'Leikskóli lokar snemma', 'Kosningaloforð', 'Málþóf', 'Flokkur fólksins', 'Eldgos', 'Hlaðvörp', 'Áhrifavaldur á jökli', 'Megrunarpeptíð', 'Labubu', 'Matcha', 'Hlaupahópur', 'Gul viðvörun', 'Einhver dettur', 'Einhver grætur', 'Einhver öskrar', 'Maður í kjól', 'Jólasveinn', 'Löggan mætir', 'Barn í aðalhlutverki', 'Amma á netinu', 'Túristi í veseni', 'Bílastæðaöpp', 'Hestur', 'Kaldur pottur', 'Sauna', 'Flugeldar', 'Stjórnarandstaðan', 'Gísli Marteinn', 'Bogi Ágústsson', 'Fréttir kl. 19', 'Skot á RÚV', 'Veðurfræðingur', 'Laxeldi í Seyðisfirði', 'Bótox', 'Orkudrykkir', 'Nikótínpúðar', 'Tesla', 'Temu', 'Costco', 'Bónus', 'Saga Garðars', 'Ólafur Darri', 'Leigumarkaðurinn', 'Vextir á láninu'], TAG = { 'Pólitík': ['Kristrún Frosta', 'Inga Sæland', 'Þorgerður Katrín', 'Sigmundur Davíð', 'Snorri Másson', 'Miðflokkurinn', 'Já-fólkið', 'Málþóf', 'Kosningaloforð'], 'Lag': ['Lokaatriðið', 'Dansatriði', 'Rappari í þingsal', 'Laufey', 'Kórsöngur', 'Brekkusöngur', 'Bubbi', 'Þjóðhátíðarlagið'], 'Skandall': ['Epstein-skjölin', 'Ráðherra segir af sér', 'Skilaboð leka', 'Leynifundur', 'Svarar ekki fjölmiðlum', 'Bústaður Gylfa'] };
const canFill = () => !!X.me && !X.me.lock && $('stage').dataset.phase === 'fill', roots = t => t.toLowerCase().split(/[\s-]+/).filter(w => w.length > 3).map(w => w.slice(0, 5));
function fillRest() { const m = X.me; if (!canFill()) return 0; const has = new Set(m.cells.filter(Boolean).map(c => c.toLowerCase())), rt = new Set(m.cells.flatMap(roots)), mix = a => a.map(t => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map(x => x[1]), free = t => !has.has(t.toLowerCase()) && !roots(t).some(r => rt.has(r)); let n = 0;
  const tag = i => X.mine.cells[i]?.querySelector('.hint')?.textContent || '', put = (i, a) => { const t = mix(a).find(free); if (!t || m.cells[i]) return; m.cells[i] = t; has.add(t.toLowerCase()); roots(t).forEach(r => rt.add(r)); n++; };
  const empty = m.cells.map((c, i) => c ? -1 : i).filter(i => i >= 0); for (const i of empty) if (TAG[tag(i)]) put(i, TAG[tag(i)]); for (const i of empty) if (!m.cells[i]) put(i, LIKELY); for (const i of empty) if (!m.cells[i]) put(i, window.SKP_WORDS || []);
  if (n) { m.rev = Math.max(m.rev + 1, X.now()); X.store.set(X.room + ':me', m); X.send(m); X.paint(); } return n; }
const fills = []; let sureT;
function fillText() { const can = canFill() && X.filled(X.me) < 25, n = can ? 25 - X.filled(X.me) : 0; for (const b of fills) { b.hidden = !can; b.textContent = b.dataset.sure ? 'Já, fylla ' + n + (X.one(n) ? ' tóman reit' : ' tóma reiti') : 'Fylla restina fyrir mig'; } }
if (!BOARD) { const mk = c => { const b = el('button', { type: 'button', className: c, hidden: true, onclick: async () => { if (!b.dataset.sure) { b.dataset.sure = 1; clearTimeout(sureT); sureT = setTimeout(() => { fills.forEach(f => delete f.dataset.sure); fillText(); }, 6000); return fillText(); } fills.forEach(f => delete f.dataset.sure); const n = fillRest(), d = b.closest('dialog'); await X.shut(d); fillText(); if (n) X.toast(n + (X.one(n) ? ' reitur fylltur' : ' reitir fylltir') + '. Ýttu á reit til að breyta.'); } }); fills.push(b); return b; };
  $('m-rank').before(mk('item')); const c = mk('btn'); c.id = 'fillb'; $('wall').before(c); for (const id of ['menu', 'cheat']) new MutationObserver(fillText).observe($(id), { attributes: true, attributeFilter: ['open'] }); }
})();
