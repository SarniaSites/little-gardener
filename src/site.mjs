// One file makes every page, so the header, footer and SEO tags can never drift apart. Run: npm run build
// This is wiring only. The look, the sections and the words are yours to design for this business.
import fs from 'node:fs';
import path from 'node:path';

import { S, JOBS } from './business.mjs';
import { logo, ico, leafIcon } from './art.mjs';
import { symbols } from './parts.mjs';
import { home } from './pages/home.mjs';
import { lawns, hedges, landscaping, work, contact, thanks, lost } from './pages/inner.mjs';
const V = Date.now().toString(36);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- helpers every page gets -------------------------------------------------------------------
const ctx = (p) => {
  const depth = p.file.split('/').length - 1, r = depth ? '../'.repeat(depth) : './';
  const to = (slug) => (slug === '' ? r : `${r}${slug}/`);
  // <img> with two sizes. name is 'work/brakes' or 'stock/slate-valley'; expects name.webp and name-sm.webp
  const img = (name, alt, { sizes = '(min-width: 768px) 50vw, 100vw', cls = '', eager = false, vt = '' } = {}) => {
    const [w, h] = size(`images/${name}.webp`), [sw] = size(`images/${name}-sm.webp`);
    return `<img src="${r}images/${name}.webp" srcset="${r}images/${name}-sm.webp ${sw}w, ${r}images/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" class="${vt ? 'pic ' : ''}${cls}"${vt ? ` style="view-transition-name:pic-${vt}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const lines = (...l) => l.map((t) => `<span class="ln"><span>${t}</span></span>`).join(' ');
  return { r, to, img, lines, S, page: p };
};
// width and height straight from the WebP header, so nothing shifts while loading
function size(f) {
  const b = fs.readFileSync(f), k = b.toString('latin1', 12, 16);
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
}

// ---- pages -------------------------------------------------------------------------------------
// title: under 60 characters. desc: 120 to 160. nav: label in the menu (leave out to keep it off). hero: photo to preload.
// Put each page's body in its own file under src/pages/ once it grows.
export const pages = [
  { slug: '', nav: '', title: 'Little Gardener Ltd | Gardeners in Jersey', desc: 'Gardeners in Jersey for mowing, new turf, hedge and tree trimming, fencing and garden clearing. See before and after photos and ask Antonio for a free quote.', hero: 'work/courtyard', body: home },
  { slug: 'lawns', nav: 'Lawns', title: 'Lawn mowing and new turf in Jersey | Little Gardener', desc: 'Lawn mowing, strimming and new turf in Jersey. See how a turfing job goes, from lifting the old grass to watering in the new, and get a free quote.', hero: 'stock/mower', service: 'Lawn care and turfing', body: lawns },
  { slug: 'hedges-and-trees', nav: 'Hedges and trees', title: 'Hedge and tree trimming in Jersey | Little Gardener', desc: 'Hedge trimming, tree trimming, garden clearing and rubbish removal in Jersey, for homes and businesses. Send a photo to Little Gardener for a free quote.', hero: 'stock/hedges', service: 'Hedge trimming, tree trimming and garden clearing', body: hedges },
  { slug: 'fencing-and-landscaping', nav: 'Fencing and landscaping', title: 'Garden fencing and landscaping in Jersey | Little Gardener', desc: 'New fences, sleeper steps, gravel terraces, planting, garden design and power washing in Jersey. See real jobs by Little Gardener and get a free quote.', hero: 'stock/raised-bed', service: 'Fencing and landscaping', body: landscaping },
  { slug: 'before-and-after', nav: 'Before and after', title: 'Gardens before and after in Jersey | Little Gardener', desc: 'Before and after photos of gardens in Jersey by Little Gardener: overgrown lawns turfed, hedges clipped, fences replaced and planters filled with new plants.', hero: 'work/roses-path', body: work },
  { slug: 'contact', nav: 'Contact', title: 'Free garden quotes in Jersey | Little Gardener', desc: 'Call Little Gardener on 07797 817773 or send a few details for a free, no-obligation quote on lawns, hedges, fencing or garden clearing in Jersey.', hero: 'stock/gloves-dark-wood', body: contact },
];

// ---- header, footer, head ----------------------------------------------------------------------
const MARK = '<svg viewBox="302 405 1310 1048" fill="currentColor" aria-hidden="true"><path d="M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z"/></svg>';
export const credit = `<a class="credit" href="https://sarniasites.com" target="_blank" rel="noopener">${MARK}<span>Made by Sarnia Sites</span></a>`;
const navItems = () => pages.filter((p) => p.nav);
const here = (p, q) => (p === q ? ' aria-current="page"' : '');

// Design these two for the business. Keep: data-header, data-menu, data-menu-open, the phone link, aria-current, and the credit.
const header = (c) => `<header class="site-header" data-header><div class="wrap bar">
<a class="brand" href="${c.to('')}" aria-label="${esc(S.name)}, home">${logo()}<span>${esc(S.short)}</span></a>
<nav aria-label="Main">${navItems().map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}</a>`).join('')}</nav>
<a class="btn btn-act max-md:!hidden" href="tel:${S.tel}">${ico.phone}${c.page.slug === 'contact' ? 'Call us' : S.telShow}</a>
<a class="icon-btn call md:hidden" href="tel:${S.tel}" aria-label="Call ${S.telShow}">${ico.phone}</a>
<button class="icon-btn burger min-[1240px]:hidden" type="button" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button></div></header>
<div class="menu" id="menu" data-menu><nav aria-label="Menu"><a href="${c.to('')}"${c.page.slug === '' ? ' aria-current="page"' : ''}>Home${leafIcon()}</a>${navItems().map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}${leafIcon()}</a>`).join('')}</nav><p class="mt-7 pb-10"><a class="btn btn-act w-full" href="tel:${S.tel}">${ico.phone}Call ${S.telShow}</a></p></div>`;
const footer = (c) => `<footer class="footer"><div class="wrap pt-14 pb-28 md:pb-10"><div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]"><div class="flex gap-5 items-start">${logo('w-[58px] h-[88px]')}<div><p class="font-display font-bold text-[1.45rem] leading-tight">${esc(S.name)}</p><p class="mt-2 max-w-[28ch]">Garden maintenance and landscaping, from La Pouquelaye, Jersey.</p></div></div>
<nav aria-label="Footer" class="grid gap-1 content-start">${navItems().map((q) => `<a class="py-1" href="${c.to(q.slug)}">${q.nav}</a>`).join('')}</nav>
<div class="grid gap-1 content-start"><a class="py-1" href="tel:${S.tel}">${S.telShow}</a><a class="py-1" href="tel:${S.tel2}">${S.tel2Show}</a><a class="py-1 break-all" href="mailto:${S.email}">${S.email}</a><a class="py-1" href="${S.facebook}" target="_blank" rel="noopener">Facebook</a></div></div>
<div class="mt-12 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 md:pl-40 lg:pl-52"><p class="text-[.95rem]">&copy; <span data-year>${new Date().getFullYear()}</span> ${esc(S.name)}</p>${credit}</div></div></footer>`;
const bar = (c) => `<div class="actionbar" data-actionbar><a class="btn btn-act" href="tel:${S.tel}">${ico.phone}Ring Antonio</a><a class="btn btn-dark" href="${c.page.slug === 'contact' ? '#name' : c.to('contact')}">Send details</a></div>`;

const jsonld = (p) => {
  const id = S.url + '#business', out = [];
  const biz = { '@type': S.type, '@id': id, name: S.name, url: S.url, image: S.url + 'images/og-image.jpg', areaServed: S.area, description: 'Garden maintenance and landscaping in Jersey' };
  if (S.tel) biz.telephone = [S.tel, S.tel2]; if (S.email) biz.email = S.email; if (S.facebook) biz.sameAs = [S.facebook];
  if (S.address) biz.address = { '@type': 'PostalAddress', ...S.address };
  if (S.hours) biz.openingHoursSpecification = S.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  out.push(biz);
  if (p.service) out.push({ '@type': 'Service', name: p.service, provider: { '@id': id }, areaServed: S.area, url: S.url + p.slug + '/' });
  if (p.slug) out.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: S.url }, { '@type': 'ListItem', position: 2, name: p.nav || p.title, item: S.url + p.slug + '/' }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': out });
};
const head = (c) => { const p = c.page, url = S.url + (p.slug ? p.slug + '/' : ''), og = S.url + (p.og || 'images/og-image.jpg'); return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>${p.base ? `<base href="${new URL(S.url).pathname}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(S.name)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.r}images/favicon.ico" sizes="32x32"><link rel="icon" href="${c.r}images/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.r}images/apple-touch-icon.png"><link rel="manifest" href="${c.r}images/site.webmanifest">
${S.fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${c.r}${f}" crossorigin>`).join('')}${p.hero ? `<link rel="preload" as="image" href="${c.r}images/${p.hero}.webp" imagesrcset="${c.r}images/${p.hero}-sm.webp ${size(`images/${p.hero}-sm.webp`)[0]}w, ${c.r}images/${p.hero}.webp ${size(`images/${p.hero}.webp`)[0]}w" imagesizes="100vw" fetchpriority="high">` : ''}
<link rel="stylesheet" href="${c.r}assets/css/styles.css?v=${V}">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[target],[download]"}}]},"eagerness":"moderate"}]}</script>
${p.noindex ? '' : `<script type="application/ld+json">${jsonld(p)}</script>`}`; };

// ---- write everything --------------------------------------------------------------------------
const extra = [
  { file: 'thanks.html', slug: 'thanks', noindex: true, title: `Message sent | ${S.name}`, desc: 'Your message has been sent.', body: thanks },
  { file: '404.html', slug: '404', noindex: true, base: true, title: `Page not found | ${S.name}`, desc: 'That page isn’t here.', body: lost },
];
for (const p of pages) p.file = p.slug ? `${p.slug}/index.html` : 'index.html';
for (const p of [...pages, ...extra]) {
  const c = ctx(p), body = p.body(c);
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, `<!doctype html>
<html lang="en-GB" data-pt="${S.transition}"><head>${head(c)}</head>
<body>${p.base ? '' : '<a class="sr-only focus:not-sr-only" href="#main">Skip to content</a>'}${symbols}${header(c)}<main id="main">${body}</main>${footer(c)}${bar(c)}
<script type="module" src="${c.r}assets/js/main.js?v=${V}"></script></body></html>\n`);
}
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${S.url}${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}sitemap.xml\n`);
fs.writeFileSync('.gitignore', 'node_modules/\n.DS_Store\n');
console.log(`${pages.length} pages + thanks + 404`);
