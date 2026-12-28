# Little Gardener Ltd

First-draft website for Little Gardener Ltd, a gardening and landscaping firm at La Pouquelaye, Jersey, run by Antonio.

**Pages:** Home, Lawns, Hedges and trees, Fencing and landscaping, Before and after, Contact (plus thanks and 404).

## Brand

| Name | Hex | Sampled from | Used for |
|---|---|---|---|
| slate | `#49544c` | logo, spade and stem | the logo, the vine |
| leaf | `#76bf49` | logo, leaves | the brand colour: grass, badges, quote band |
| hedge | `#376716` | Facebook banner | darker green in the drawings and hover states |
| moss | `#17370b` | Facebook banner | dark sections, menu |
| action | `#c2043b` | the red flowers in pack photo img-016 | Call, quote and send buttons, and the mower |
| soil | `#33241c` | topsoil in img-029, in shadow | closing section and footer |
| sky / mist / ink / sun | `#d6ebf5` `#eef5e8` `#18241a` `#f6cf2d` | pack photos and tints of the greens | grounds, text, small details |

**Fonts:** Gabarito (headings) and Atkinson Hyperlegible Next (text), both self-hosted, licence in `assets/fonts/OFL.txt`.

**Motif:** the logo's spade with a vine growing out of it. The logo was redrawn as an SVG from the profile picture (same shapes and colours). The spade blade is the number badge, the map-style markers and the big outline under the lawn. The leaf cuts the corners of photos and buttons and marks lists and links. The stem becomes the vine in the three-stage job. Pages change with grass growing up the screen.

**Drawings:** everything animated is in `src/art.mjs`. They pause off screen and stop for people who have reduced motion turned on.

## Editing

- Words: `src/pages/home.mjs` and `src/pages/inner.mjs`
- Phone, email, address, web address and the eight garden jobs: `src/business.mjs`
- Header, footer and page titles: `src/site.mjs`
- Colours: `tailwind.config.js`
- Then `npm install` once and `npm run build`

## Stock photos to swap

All from Unsplash, free licence. None is captioned as the client's own work. Listed in `images/stock/credits.json`.

| File | Where |
|---|---|
| `mower` | Home tile, Lawns hero |
| `hedges` | Home tile, Hedges hero |
| `raised-bed` | Home tile, Fencing and landscaping hero |
| `potting` | Home, Antonio section. **Best swapped for a photo of Antonio** |
| `wet-grass` | Lawns |
| `climber-sky` | Hedges and trees, tree trimming |
| `planting-gloves`, `garden-table` | Fencing and landscaping |
| `gloves-dark-wood`, `wheelbarrow` | Contact |
| `dark-leaves` | Thanks and 404 pages |

Everything else is from Little Gardener's own Facebook photos.

## Check with the owner

- **Phone:** the mobile 07797 817773 (from their flyers) is the main number. The landline 01534 735328 is on their Facebook page. Are both current?
- Antonio's name comes from a customer review ("Antonio and his team"). Is Antonio the owner, and happy to be named?
- "We come when we say we will" and "We clear up before we go" are based on their reviews.
- Service wording about regular visits, edges, strimming, how turf is laid, garden visits before quoting, protected trees and nesting birds describes a normal gardening job. It isn't from the pack.
- We paired the before and after photos by eye. Ask the owner to confirm each pair.
- Steps, gravel and terraces come from their photos, not their written list of services.
- Their old rubbish-removal flyer says "Fully insured". Left off until confirmed.

**Left out of the pack:** the 10% offers (they have end dates), job adverts, Christmas and New Year posts, the separate office and garage cleaning flyer, the stock banner photo, and all follower and recommendation counts.

## Going live: checklist

- [ ] Swap the stock photos for the client's own where they have them. All reviews on the site are real, so there are no placeholders to replace
- [ ] Client buys their domain in their own name (roughly £10 a year for .com). Their flyers mention little-gardener.co.uk, so ask if they still own it
- [ ] Help the client create a free Cloudflare account in their name. Connect this repo to Cloudflare Pages (branch `main`, no build command, output = repo root) and add the domain
- [ ] Change `url` in `src/business.mjs` to the real domain and run `npm run build` (updates canonical, share tags, JSON-LD, sitemap and the form's return address)
- [ ] Change `formEmail` in `src/business.mjs` to the client's email, rebuild, and activate FormSubmit
- [ ] Confirm phone and email, and get the client to sign off the services wording
- [ ] Go through "Check with the owner" above
- [ ] Optional: transfer the repo to the client's own GitHub

## Source

Built from the Facebook pack in `_fb-pack/` (not published on the live site).
