// Pieces used on more than one page.
import { use, leafIcon, grass, underground, butterfly, bee, ico, symbols, crawler } from './art.mjs';
import { S } from './business.mjs';
export const go = (href, text, cls = '') => `<a class="link ${cls}" href="${href}">${text}${leafIcon('go')}</a>`;
export const call = (cls = 'btn-line', text = `Call ${S.telShow}`) => `<a class="btn ${cls}" href="tel:${S.tel}">${ico.phone}${text}</a>`;
export const ticks = (...l) => `<ul class="ticks">${l.map((t) => `<li>${leafIcon()}<span>${t}</span></li>`).join('')}</ul>`;
export const badge = (t) => `<span class="badge">${use('blade')}<b>${t}</b></span>`;

// Push the mower across: the finished photo shows behind it
export const slider = (c, { id, before, after, altB, altA, cls = 'leafcut', p = 46, tool = 'mower', demo = false, sizes = '(min-width: 1024px) 60vw, 100vw', style = '' }) => `<div class="ba ${cls}" data-ba ${demo ? 'data-demo' : ''} style="--p:${p};${style}"><div class="shell">${c.img(`work/${before}`, altB, { sizes })}<div class="aft">${c.img(`work/${after}`, altA, { sizes })}</div><span class="tag a">After</span><span class="tag b">Before</span><span class="blade"></span></div><input type="range" min="0" max="100" value="${p}" aria-label="${id}: slide to compare before and after"><div class="rig rig-${tool}" aria-hidden="true">${use(tool, '', '0 0 210 134')}${[0, 1, 2, 3, 4].map((i) => `<i class="clip" style="--i:${i}"></i>`).join('')}</div></div>`;

export const lawnEdge = (s = 11, cls = '') => `<div class="lawnline" data-amb aria-hidden="true">${grass({ s, h: 72, cls })}</div>`;

export const ihero = (c, { h1, p, pic, alt, vt, pos = '50% 50%', s = 3 }) => `<section class="ihero" data-amb><div class="ph">${c.img(pic, alt, { sizes: '100vw', eager: true, vt }).replace('style="', `style="object-position:${pos};`).replace(/(<img(?![^>]*style=)[^>]*) decoding/, `$1 style="object-position:${pos}" decoding`)}</div>
${butterfly('low', "offset-path:path('M760 -40C820 160 980 60 1080 200S1300 330 1380 180 1240 60 1120 130 900 240 760 -40z');--t:20s;--dl:-5s")}
<div class="copy wrap"><h1 data-lines>${c.lines(...h1)}</h1><p data-rise>${p}</p></div>${lawnEdge(s)}</section>`;

export const ending = (c, { h2 = 'Show us the garden', p = 'Ring Antonio, or write a few lines about what needs doing. Photos help a lot, and you can email those. The quote is free and there’s no obligation.', s = 31 } = {}) => `<section class="dirt" data-amb><div class="turf">${grass({ s, h: 64, cls: 'dark' })}${crawler('snail', 'snail', 46)}</div>${underground()}<div class="scrim"></div>
<div class="wrap relative z-[2] pt-[262px] min-[900px]:pt-28 pb-16 min-[900px]:pb-36"><div class="max-w-[34rem]"><h2 data-rise>${h2}</h2><p class="mt-5 text-[1.16rem]" data-rise>${p}</p><div class="mt-8 flex flex-col sm:flex-row gap-3" data-rise>${call('btn-act')}<a class="btn btn-line" href="${c.to('contact')}">Write to us</a></div></div></div></section>`;

export const quote = (text, who, cls = '') => `<figure class="${cls}"><blockquote>${text}</blockquote><figcaption class="mt-3 font-display font-semibold">${who}</figcaption></figure>`;
export { symbols };
