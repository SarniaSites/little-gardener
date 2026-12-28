import { growingLogo, garden, vine, lunch, use, leafIcon, butterfly, bee, grass, ico, robin, crawler, falling } from '../art.mjs';
import { go, call, ticks, badge, slider, ending, quote } from '../parts.mjs';
import { S, JOBS } from '../business.mjs';
const BA = [
  { id: 'Back garden', before: 'roses-before', after: 'roses-after', altB: 'Back garden with knee-high grass and thistles, and a strimmer lying on the first cleared strip', altA: 'The same garden with a new striped lawn being watered', line: 'Long grass, thistles and a strimmer just getting started. Then new turf, with the pink flowers left where they were.' },
  { id: 'Side lawn', before: 'side-lawn-before', after: 'side-lawn-after', altB: 'Narrow lawn half dug out, with a wheelbarrow on bare earth', altA: 'The same lawn turfed, with stripes and white stone along the fence', line: 'The old grass came up by the barrow load. The new lawn runs right to the path, with white stone along the fence.' },
  { id: 'Raised planter', before: 'planter-before', after: 'planter-after', altB: 'Concrete planter full of dead stems', altA: 'The same planter with dark mulch and new grasses and shrubs', tool: 'trowel', line: 'Dead stems out, dark mulch down, then grasses and small shrubs around the tree.' },
];
const tile = (c, { slug, h, p, pic, alt, vt, cls, link, pos = '50% 50%', extra = '' }) => `<a class="tile ${cls}" href="${c.to(slug)}" data-rise>${c.img(pic, alt, { vt, sizes: '(min-width: 1024px) 58vw, 100vw' }).replace(/ style="/, ` style="object-position:${pos};`)}${extra}<span class="txt block"><h3>${h}</h3><p>${p}</p><span class="link">${link}${leafIcon('go')}</span></span></a>`;
const stage = (c, i, pic, alt, h, p) => `<li class="stage-row"><div class="pic-side ${i % 2 ? 'leafcut' : 'leafcut-r'}" data-wipe="${i % 2 ? 'left' : 'right'}">${c.img(`work/${pic}`, alt, { sizes: '(min-width: 900px) 42vw, 88vw' })}</div><div data-rise><div class="flex items-center gap-4">${badge(i)}<h3 class="!text-[clamp(1.6rem,2.8vw,2.3rem)]">${h}</h3></div><p class="mt-4 max-w-[36ch]">${p}</p></div></li>`;

export const home = (c) => `
<section class="hero" data-amb>
<div class="ph"><img class="settle" src="${c.r}images/work/courtyard.webp" srcset="${c.r}images/work/courtyard-sm.webp 760w, ${c.r}images/work/courtyard.webp 1920w" sizes="100vw" width="1920" height="998" alt="Courtyard garden with rounded, freshly clipped hedges, raked gravel and a small table" fetchpriority="high" style="object-position:66% 50%"></div>
${butterfly('', "offset-path:path('M1500 300C1300 120 1180 420 1010 250S900 90 1100 130 1360 380 1500 300z');--t:17s")}
${bee('', "offset-path:path('M-40 520C160 380 300 640 480 560S860 640 980 520 1240 640 1560 480');--t:21s;--dl:-9s")}
<div class="grow">${growingLogo('hero')}</div>
<div class="copy wrap"><h1 data-lines>${c.lines('Gardens cut,', 'cleared and', 'turfed')}</h1>
<p class="place" data-rise>Gardeners in Jersey</p>
<p class="mt-3 max-w-[31ch] md:max-w-[38ch] text-[1.14rem]" data-rise>Antonio and his team mow lawns, trim hedges, put up fences and take on the gardens that have got away from you.</p>
<div class="btns mt-7 flex flex-wrap gap-3" data-rise><a class="btn btn-act" href="${c.to('contact')}">Get a free quote</a>${call()}</div></div>
<div class="lawnline" aria-hidden="true">${grass({ s: 9, h: 72, cls: 'short', flowers: false, min: 0.3 })}${grass({ s: 11, h: 72, cls: 'long' })}<div class="drive">${use('mower', '', '0 0 210 134')}</div></div>
</section>

<section class="sec ba-home" id="mower"><div class="wrap">
<div class="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end"><div><h2 data-rise>Push the mower across</h2><p class="mt-4 max-w-[52ch]" data-rise>Three of our jobs, photographed before we started and after we’d finished.</p></div>
<div class="tabs" role="tablist" aria-label="Choose a job" data-tabs>${BA.map((b, i) => `<button role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}>${b.id}</button>`).join('')}</div></div>
${BA.map((b, i) => `<div role="tabpanel" id="p${i}" aria-labelledby="t${i}" class="mt-8" ${i ? 'hidden' : ''}>${slider(c, { ...b, demo: i === 0, sizes: '(min-width: 1280px) 1170px, 100vw' })}<div class="mt-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-start"><p class="max-w-[56ch] text-[1.14rem]">${b.line}</p>${go(c.to('before-and-after'), 'All the before and afters')}</div></div>`).join('')}
</div></section>

<section class="sortit" data-amb data-garden id="garden">
<div class="mx-auto max-w-[1500px] grid lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]">
<div class="order-2 lg:order-1 stage lg:self-end">${garden()}${JOBS.map((j, i) => `<button class="spot" type="button" data-job="${j.id}" aria-pressed="false" aria-label="${j.name}" style="left:${j.x}%;top:${j.y}%">${use('blade', 'bl', '0 0 64 72')}<b>${i + 1}</b>${ico.tick}</button>`).join('')}</div>
<div class="order-1 lg:order-2 px-[var(--gutter)] lg:pl-12 pt-16 pb-8 lg:py-14 lg:max-w-[40rem]"><h2 data-rise>Tap what needs doing</h2><p class="mt-4 max-w-[44ch]" data-rise>There are eight jobs in this garden. Tap the ones that sound like yours and we’ll put them on your quote form.</p>
<ul class="jobs mt-6 hidden lg:block">${JOBS.map((j, i) => `<li><button type="button" data-job="${j.id}" aria-pressed="false"><span class="num">${use('blade', '', '0 0 64 72')}<b>${i + 1}</b></span><span>${j.name}<small>${j.line}</small></span>${leafIcon()}</button></li>`).join('')}</ul>
<div class="hidden lg:flex flex-wrap gap-3 mt-7"><a class="btn btn-act" data-send href="${c.to('contact')}">Send us the list</a><button class="btn btn-line" type="button" data-all>Do the lot</button></div></div>
</div>
<div class="lg:hidden bg-[#64ab3b] px-[var(--gutter)] pt-4 pb-10 order-3"><p class="font-display font-semibold text-[1.2rem] min-h-[3.4em]" data-say aria-live="polite">Tap a number on the drawing.</p><div class="grid grid-cols-2 gap-3 mt-2"><a class="btn btn-act !px-3" data-send href="${c.to('contact')}">Send us the list</a><button class="btn btn-dark !px-3" type="button" data-all>Do the lot</button></div></div>
</section>

<section class="sec" data-amb><div class="wrap"><div class="grid gap-5 md:grid-cols-[1fr_1fr] md:items-end mb-9"><h2 data-rise>What we do in your garden</h2><p class="max-w-[46ch]" data-rise>Some people have us back regularly. Others call once, when the garden has got ahead of them. Either is fine.</p></div>
<div class="relative grid gap-4 lg:gap-5 lg:grid-cols-12 lg:grid-rows-[310px_310px]">${crawler('ladybird', 'top', 32)}
${tile(c, { slug: 'lawns', vt: 'lawns', cls: 'leafcut lg:col-span-7 lg:row-span-2 min-h-[400px]', pic: 'stock/mower', alt: 'Push mower on a lawn', pos: '62% 50%', h: 'Lawns and turf', p: 'Mowing and lawn care, or a whole new lawn laid from rolls.', link: 'Lawns and turf' })}
${tile(c, { slug: 'hedges-and-trees', vt: 'hedges', cls: 'leafcut-r lg:col-span-5 min-h-[310px]', pic: 'stock/hedges', alt: 'Gravel path between tall clipped hedges', pos: '50% 40%', h: 'Hedges, trees and clearing', p: 'Trimmed, cut back and taken away.', link: 'Hedges and clearing' })}
${tile(c, { slug: 'fencing-and-landscaping', vt: 'fencing', cls: 'leafcut lg:col-span-5 min-h-[310px]', pic: 'stock/raised-bed', alt: 'Raised timber beds in front of a slatted fence', pos: '60% 50%', h: 'Fencing and landscaping', p: 'Fences, sleeper steps, gravel and planting.', link: 'Fencing and landscaping' })}
</div></div></section>

<section class="sec bg-moss text-white overflow-hidden" data-amb>${butterfly('text-white', "color:#fff;offset-path:path('M1500 200C1300 420 1100 160 900 380S500 640 300 420 -40 300 -60 200');--t:28s")}
<div class="wrap relative"><h2 data-rise class="max-w-[14ch]">A family lawn in three stages</h2><p class="mt-4 max-w-[50ch]" data-rise>One long back garden, from worn-out grass to stripes.</p>
<ol class="stages mt-14 grid gap-16 lg:gap-24">${vine({ h: 1300, amp: 30, step: 118, cls: 'max-[899px]:hidden' })}${vine({ h: 1300, amp: 9, step: 96, w: 70, ls: 0.4, sw: 5, cls: 'min-[900px]:hidden' })}
${stage(c, 1, 'long-lawn-before', 'Worn lawn with two football goals, new timber stacked on the patio', 'Worn thin', 'The grass had thinned out under two goals and a basketball hoop. The timber for the new edging is already on the patio.')}
${stage(c, 2, 'long-lawn-turf', 'Dark topsoil raked level with rolls of turf set out in rows', 'Turf set out', 'Old grass gone, fresh topsoil raked level, and the turf put out in rolls so it’s close to hand for laying.')}
${stage(c, 3, 'long-lawn-after', 'Finished striped lawn running up to a goal under a tree', 'Stripes', 'The finished lawn, edge to edge. The hoop stayed on the patio and the goal has moved to the far end.')}
</ol><div class="mt-14 max-[899px]:pl-[62px]">${go(c.to('lawns'), 'How we lay a new lawn')}</div></div></section>

<section class="sec bg-leaf overflow-hidden" data-amb><div class="wrap"><div class="grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
<div>${quote('<p class="font-display font-extrabold tracking-[-.032em] leading-[.98] text-[clamp(2.4rem,5.4vw,4.6rem)]">“They do not stop, not even for a lunch break.”</p>', 'Richard K, who found us “by far the best gardeners” they’d used')}</div><div>${lunch()}</div></div>
<div class="mt-14 grid gap-4 md:grid-cols-12" data-stagger>
${quote('“Unbelievably hard worker. Charming guy comes when he says and does a great job. We have used him for two years.”', 'Talia F', 'leafcut bg-white p-7 md:col-span-6 text-[1.2rem] leading-snug').replace('<figure ', '<figure data-rise ')}
${quote('“Very hardworking. Come when he says. Leaves everything tidy.”', 'Sue L', 'leafcut-r bg-moss text-white p-7 md:col-span-3').replace('<figure ', '<figure data-rise ')}
${quote('“Antonio and his team did an amazing job.”', 'Kay B', 'leafcut bg-white p-7 md:col-span-3').replace('<figure ', '<figure data-rise ')}
</div><div class="mt-8">${`<a class="link" href="${S.facebook}/reviews" target="_blank" rel="noopener">Leave a review</a>`}</div></div></section>

<section class="grid lg:grid-cols-2 bg-mist items-stretch pb-16 lg:pb-0 relative overflow-hidden" data-amb><div class="relative min-h-[330px] lg:min-h-[640px]"><div class="absolute inset-0 leafcut-r !rounded-tl-none" data-wipe="left">${c.img('stock/potting', 'Gloved hands holding a young plant with soil round its roots', { cls: 'fill', sizes: '(min-width: 1024px) 50vw, 100vw' })}</div></div>
<div class="px-[var(--gutter)] py-14 lg:p-20 lg:pb-36 self-center max-w-[44rem]"><h2 data-rise>Antonio and the team</h2><p class="mt-5" data-rise>Little Gardener is Antonio and his team, based at La Pouquelaye. Most of our photos are of family gardens around Jersey. We do offices as well, and we’ve been thanked for the pollinator patch at one customer’s new office.</p>
<div class="mt-7" data-rise>${ticks('We come when we say we will.', 'We clear up before we go.', 'Quotes are free, with no obligation.')}</div><div class="mt-7" data-rise>${go(c.to('contact'), 'Get in touch')}</div></div>${robin('max-lg:hidden', 'right:7%;bottom:58px')}</section>
${ending(c)}`;
