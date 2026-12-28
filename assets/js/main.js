// Site interactions. Small on purpose: nothing here runs on every scroll frame except the header check.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
const header = $('[data-header]'), bar = $('[data-actionbar]'), menu = $('[data-menu]'), opener = $('[data-menu-open]');
let last = scrollY, queued = false;
const onScroll = () => {
  queued = false; const y = scrollY, open = menu?.classList.contains('is-open');
  header?.classList.toggle('is-solid', y > 40);
  if (!open) header?.classList.toggle('is-hidden', y > 500 && y > last + 4 ? true : y < last - 4 || y < 500 ? false : header.classList.contains('is-hidden'));
  bar?.classList.toggle('is-shown', y > 400); last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

/* menu */
const setMenu = (open) => { if (!menu) return; menu.classList.toggle('is-open', open); menu.inert = !open; opener?.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) $('a,button', menu)?.focus({ preventScroll: true }); else opener?.focus({ preventScroll: true }); };
if (menu) { menu.inert = true; opener?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))); $('[data-menu-close]')?.addEventListener('click', () => setMenu(false)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); }); addEventListener('pagehide', () => { menu.classList.remove('is-open'); document.documentElement.style.overflow = ''; }); }

/* reveals, once each. Children of [data-stagger] get their delay from their place in the row */
$$('[data-stagger]').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i % 6)));
$$('[data-lines]').forEach((h) => $$('.ln', h).forEach((l, i) => l.firstElementChild?.style.setProperty('--i', i)));
const items = $$('[data-lines],[data-rise],[data-wipe],[data-draw]').filter((el) => !el.closest('[data-rail]'));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
items.forEach((el) => io.observe(el));
// a wipe starts fully clipped, which some browsers count as "not on screen": watch its parent instead
items.filter((el) => el.hasAttribute('data-wipe')).forEach((el) => { io.unobserve(el); new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { el.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(el.parentElement); });

// inside a rail, show the whole row at once: cards off to the side would otherwise stay hidden until swiped to
$$('[data-rail]').forEach((r) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { $$('[data-rise],[data-wipe],[data-draw]', r).forEach((el) => el.classList.add('in')); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(r));

/* rails: arrows and mouse drag. Touch already works */
$$('[data-rail]').forEach((rail) => {
  const n = rail.dataset.rail, prev = $(`[data-rail-prev="${n}"]`), next = $(`[data-rail-next="${n}"]`), step = () => (rail.children[1]?.offsetLeft ?? 316) - (rail.children[0]?.offsetLeft ?? 0);
  const update = () => { const max = rail.scrollWidth - rail.clientWidth; if (prev) prev.disabled = rail.scrollLeft < 4; if (next) next.disabled = rail.scrollLeft > max - 4; };
  const go = (d) => rail.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1)); next?.addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true }); addEventListener('resize', update); update();
  let down = false, x0 = 0, l0 = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { down = true; x0 = e.clientX; l0 = rail.scrollLeft; } });
  addEventListener('pointermove', (e) => { if (down && (rail.classList.contains('is-dragging') || Math.abs(e.clientX - x0) > 6)) { rail.classList.add('is-dragging'); rail.scrollLeft = l0 - (e.clientX - x0); } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (!rail.classList.contains('is-dragging')) return; rail.classList.remove('is-dragging'); const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; rail.addEventListener('click', block, { capture: true, once: true }); setTimeout(() => rail.removeEventListener('click', block, { capture: true }), 60); });
  $$('img', rail).forEach((i) => (i.draggable = false));
});

/* map: <div data-map="https://maps.google.com/maps?q=...&output=embed" data-map-title="Map showing ..."> loads when nearly on screen */
$$('[data-map]').forEach((m) => new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const f = document.createElement('iframe'); f.title = m.dataset.mapTitle; f.src = m.dataset.map; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; m.append(f); }, { rootMargin: '300px' }).observe(m));

/* forms: check in place, then a sending state */
$$('[data-form]').forEach((form) => {
  form.noValidate = true;
  const check = (i) => { const v = i.value.trim(); let ok = !(i.required && !v); if (ok && i.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (ok && i.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 6; i.closest('.field')?.classList.toggle('is-invalid', !ok); i.setAttribute('aria-invalid', String(!ok)); return ok; };
  const inputs = $$('.field input, .field textarea, .field select', form);
  inputs.forEach((i) => { i.addEventListener('blur', () => i.value && check(i)); i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i)); });
  form.addEventListener('submit', (e) => { const bad = inputs.filter((i) => !check(i)); if (bad.length) { e.preventDefault(); bad[0].focus(); return; } const b = $('[data-submit]', form); if (b) { b.disabled = true; b.textContent = 'Sending'; } });
});
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---- Little Gardener ---- */
// drawings only move while they are on screen
$$('[data-amb]').forEach((el) => new IntersectionObserver((es) => es.forEach((e) => el.classList.toggle('play', e.isIntersecting)), { rootMargin: '60px' }).observe(el));
if (opener) new MutationObserver(() => document.body.classList.toggle('has-menu', opener.getAttribute('aria-expanded') === 'true')).observe(opener, { attributes: true });

/* push the mower: the range input does the work, so arrow keys and screen readers get it too */
$$('[data-ba]').forEach((ba) => {
  const input = $('input', ba); let t, stop = false;
  const set = (v) => { ba.style.setProperty('--p', v); ba.classList.add('is-moving'); clearTimeout(t); t = setTimeout(() => ba.classList.remove('is-moving'), 160); };
  input.addEventListener('input', () => { stop = true; set(input.value); });
  if (ba.hasAttribute('data-demo') && !still) { ba.style.setProperty('--p', 3); new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const end = +input.value, t0 = performance.now(); const run = (now) => { if (stop) return; const k = Math.min(1, (now - t0) / 2200), e = 1 - Math.pow(1 - k, 3); set(3 + (end - 3) * e); if (k < 1) requestAnimationFrame(run); }; setTimeout(() => requestAnimationFrame(run), 350); }, { threshold: 0.35 }).observe(ba); }
});
$$('[data-tabs]').forEach((bar) => { const tabs = $$('[role="tab"]', bar); const pick = (i, focus) => tabs.forEach((b, k) => { const on = k === i; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; if (on && focus) b.focus(); });
  tabs.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); } }); }); });

/* the garden you tap. Each job tidies its part of the drawing and goes on the list for the quote form */
$$('[data-garden]').forEach((g) => {
  const svg = $('.garden', g), ids = [...new Set($$('[data-job]', g).map((b) => b.dataset.job))], on = new Set(), say = $('[data-say]', g), send = $$('[data-send]', g), base = send[0].getAttribute('href');
  const parts = { lawn: ['.j-lawn2'] }, names = Object.fromEntries($$('.spot', g).map((b) => [b.dataset.job, b.getAttribute('aria-label')]));
  const paint = (id, state) => { (parts[id] || [`.j-${id}`]).forEach((s) => $(s, svg).classList.toggle('on', state)); $$(`[data-job="${id}"]`, g).forEach((b) => b.setAttribute('aria-pressed', String(state))); };
  const after = () => { svg.classList.toggle('all', on.size === ids.length); const q = [...on].join(','); send.forEach((a) => { a.href = q ? `${base}?jobs=${q}` : base; a.textContent = on.size > 1 ? `Send us all ${on.size}` : on.size ? 'Send us this one' : 'Send us the list'; }); $$('[data-all]', g).forEach((b) => (b.textContent = on.size === ids.length ? 'Start again' : 'Do the lot')); };
  $$('[data-job]', g).forEach((b) => b.addEventListener('click', () => { const id = b.dataset.job, s = !on.has(id); on[s ? 'add' : 'delete'](id); paint(id, s); after(); if (say) say.textContent = s ? (on.size === ids.length ? 'That’s the lot. Time for a cup of tea.' : `${names[id]}: done.`) : `${names[id]}: taken off the list.`; }));
  $$('[data-all]', g).forEach((b) => b.addEventListener('click', () => { const s = on.size !== ids.length; ids.forEach((id, i) => { if (on.has(id) === s) return; on[s ? 'add' : 'delete'](id); setTimeout(() => paint(id, s), still || !s ? 0 : i * 260); }); after(); if (say) say.textContent = s ? 'All eight done.' : 'Tap a number on the drawing.'; }));
});
/* contact: bring the picked jobs over, and grow the sunflower as the form fills in */
const form = $('[data-sun]');
if (form) {
  const JOB = { lawn: ['Mow the lawn', 'Lawn care and mowing'], hedge: ['Trim the hedge', 'Hedge trimming'], tree: ['Cut back the tree', 'Tree trimming'], fence: ['Replace the fence', 'Fencing'], patio: ['Wash the patio', 'Power washing'], bed: ['Plant the border', 'Planting, mulch or design'], clear: ['Take the rubbish away', 'Garden clearing or rubbish'], steps: ['Build some steps', 'Steps and landscaping'] };
  const picked = (new URLSearchParams(location.search).get('jobs') || '').split(',').filter((k) => Object.hasOwn(JOB, k));
  if (picked.length) { $('#message').value = `Jobs I picked:\n${picked.map((k) => `- ${JOB[k][0]}`).join('\n')}\n\n`; $('#service').value = picked.length === 1 ? JOB[picked[0]][1] : 'Something else'; }
  const f = $('[data-flower] svg'), ins = $$('.field input, .field select, .field textarea', form);
  const grow = () => { const n = ins.filter((i) => i.value.trim() && i.checkValidity()).length; f.style.setProperty('--g', n); f.setAttribute('class', `sunflower g${n}`); };
  form.addEventListener('input', grow); form.addEventListener('change', grow); grow();
}
/* photo viewer */
const lb = $('dialog.lb');
if (lb) { const all = $$('[data-full]'), img = $('img', lb), cap = $('p', lb); let i = 0; const show = (k) => { i = (k + all.length) % all.length; img.src = all[i].dataset.full; img.alt = cap.textContent = all[i].dataset.cap; };
  all.forEach((b, k) => b.addEventListener('click', () => { show(k); lb.showModal(); document.documentElement.classList.add('noscroll'); }));
  $('[data-prev]', lb).addEventListener('click', () => show(i - 1)); $('[data-next]', lb).addEventListener('click', () => show(i + 1)); $('[data-x]', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('close', () => document.documentElement.classList.remove('noscroll')); lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); }); lb.addEventListener('click', (e) => { if (e.target.tagName === 'FIGURE') lb.close(); }); }
