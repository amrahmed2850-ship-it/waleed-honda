import { table, verdict } from './cmp.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.body.dataset.root, data = JSON.parse($('#data')?.textContent ?? '{}');
const money = x => Number(x).toLocaleString('en-US');

// الهيرو: أي عنصر عليه data-f بيتغير مع السكوتر المختار
const hero = $('[data-hero]');
if (hero && data.hero) {
  const H = data.hero; let cur = 0;
  const show = i => {
    cur = (i + H.length) % H.length; const s = H[cur];
    for (const e of $$('[data-f]', hero)) {
      const f = e.dataset.f;
      if (f === 'img') { e.src = root + s.img; e.alt = s.name; e.getAnimations().forEach(a => a.cancel()); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) e.animate([{ opacity: 0, translate: '-6% 0' }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' }); }
      else if (f === 'link') e.href = root + s.url; else if (f === 'facts') e.innerHTML = s.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); else e.textContent = s[f];
    }
    $$('[data-i]', hero).forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === cur));
    $$('[data-o]', hero).forEach(b => { let o = +b.dataset.o - cur; if (o > H.length / 2) o -= H.length; if (o < -H.length / 2) o += H.length; b.style.setProperty('--o', o); b.style.setProperty('--d', Math.abs(o)); b.toggleAttribute('data-on', !o); });
  };
  hero.addEventListener('click', e => { const g = e.target.closest('[data-go]'), i = e.target.closest('[data-i]'), o = e.target.closest('[data-o]:not([data-on])'); if (g) show(cur + +g.dataset.go); else if (i) show(+i.dataset.i); else if (o) { e.preventDefault(); show(+o.dataset.o); } });
  let x0 = null, y0; const pic = $('.swipe', hero);
  pic?.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  pic?.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx > 0 ? 1 : -1)); }, { passive: true });
  addEventListener('load', () => H.slice(1).forEach(s => { new Image().src = root + s.img; }));
}

// هيرو الميزانية
const find = $('#budget');
if (find) {
  let fuel = ''; const all = data.all, out = $('#found');
  const run = () => {
    const max = +find.value, ok = all.filter(s => (!fuel || s.fuel === fuel) && s.price <= max).sort((a, b) => b.price - a.price), s = ok[0];
    $('#sum').textContent = money(max); find.style.setProperty('--at', `${(max - find.min) / (find.max - find.min) * 100}%`);
    out.hidden = !s; $('#none').hidden = !!s; if (!s) return;
    const im = $('img', out); if (!im.src.endsWith(s.img)) im.src = root + s.img; im.alt = s.ar;
    $('b', out).textContent = s.ar; $('.pr', out).textContent = `${money(s.price)} جنيه`; $('.hs', out).href = $('.go1', out).href = root + s.u;
    const m = $('.go2', out); m.textContent = ok.length > 1 ? `كل اللي في ميزانيتك (${ok.length})` : 'كل السكوترات'; m.href = ok.length > 1 ? `${root}${fuel || 'scooters'}/?max=${max}` : `${root}scooters/`;
  };
  find.addEventListener('input', run);
  $$('[data-fuel]').forEach(b => b.addEventListener('click', () => { fuel = b.dataset.fuel; $$('[data-fuel]').forEach(x => x.setAttribute('aria-pressed', x === b)); run(); })); run();
}

// القايمة: ترتيب بالسعر، وفلتر الميزانية اللي جاي من الهيرو
const list = $('#list');
if (list) {
  const items = [...list.children], first = [...items], max = +new URLSearchParams(location.search).get('max'), btn = $('#sort'); let k = 0;
  if (max > 0) { items.forEach(li => { li.hidden = +li.dataset.p > max; }); const p = $('#only'); p.hidden = false; $('b', p).textContent = money(max); }
  btn.addEventListener('click', () => { k = (k + 1) % 3; const o = k ? [...items].sort((a, b) => (a.dataset.p - b.dataset.p) * (k === 1 ? 1 : -1)) : first; list.append(...o); btn.textContent = ['رتّب بالسعر', 'الأرخص الأول', 'الأغلى الأول'][k]; });
}

// صفحة السكوتر: الألوان والزوايا
const gal = $('#gal');
if (gal) {
  const big = $('#big');
  gal.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c) { $$('[data-c]', gal).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-set]', gal).forEach(x => { x.hidden = x.dataset.set !== b.dataset.c; }); $(`[data-set="${b.dataset.c}"] button`, gal)?.click(); return; }
    big.src = b.dataset.src; big.alt = b.dataset.alt; $$('[data-src]', gal).forEach(x => x.setAttribute('aria-pressed', x === b)); });
}

// صفحة المقارنة
const A = $('#a'), B = $('#b');
if (A) {
  const all = Object.fromEntries(data.all.map(s => [s.id, s])), q = new URLSearchParams(location.search);
  if (all[q.get('a')]) A.value = q.get('a'); if (all[q.get('b')]) B.value = q.get('b');
  const draw = () => {
    const a = all[A.value], b = all[B.value], same = a === b;
    [[a, '#pa'], [b, '#pb']].forEach(([s, id]) => { const e = $(id); e.href = root + s.u; $('img', e).src = root + s.img; $('img', e).alt = s.ar; });
    $('#res').innerHTML = same ? '<p class="empty">اخترت نفس السكوتر مرتين. غيّر واحد فيهم.</p>' : `${table(a, b)}<h2>تاخد مين؟</h2>${verdict(a, b) || ''}${a.fuel !== b.fuel ? '<p class="mut">واحد بنزين وواحد كهرباء: احسب كمان مشوارك اليومي ومكان الشحن.</p>' : ''}`;
    history.replaceState(null, '', `?a=${a.id}&b=${b.id}`);
  };
  A.addEventListener('change', draw); B.addEventListener('change', draw); draw();
}
