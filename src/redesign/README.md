# RVA Matcha — Zine Edition Redesign

Drop-in replacement for your existing `src/` folder. All files are structured to match your current Astro project exactly.

---

## How to install

1. **Back up** your current `src/` folder first.
2. Copy the contents of this `redesign/src/` into your project's `src/` folder, replacing existing files.
3. Your `src/content/shops.js` is **unchanged** — don't overwrite it, or copy it back after.
4. Run `npm run dev` and verify locally.

```
cp -r redesign/src/styles/   src/styles/
cp -r redesign/src/layouts/  src/layouts/
cp -r redesign/src/components/ src/components/
cp -r redesign/src/pages/    src/pages/
```

---

## What changed

| File | Change |
|---|---|
| `src/styles/global.css` | Full redesign — Bebas Neue display type, ink/paper palette, zine tokens |
| `src/layouts/Base.astro` | New nav (dark ink bar, mobile hamburger) + footer |
| `src/components/ShopCard.astro` | Newspaper grid cards with thick borders, big number overlays |
| `src/components/AdSlot.astro` | Restyled to match paper/ink aesthetic |
| `src/pages/index.astro` | New hero, author intro, zine map, Carytown spotlight |
| `src/pages/shops/index.astro` | Ink-panel grid, hover lift effect |
| `src/pages/shops/[slug].astro` | Full-width drink photo (object-fit:contain), sidebar layout |
| `src/pages/best-matcha-richmond.astro` | Ranked list with Bebas Neue numbers |
| `src/pages/blog/index.astro` | Ink-panel cards with post numbers |
| `src/pages/advertise.astro` | Zine-styled pricing cards |

---

## Fonts

The redesign uses Google Fonts loaded via CSS `@import` in `global.css`:
- **Bebas Neue** — display headlines
- **Cormorant Garamond** — italic quotes and must-try text
- **DM Sans** — body copy

No additional font install needed.

---

## Images

Photos are served from `/public/images/` (your existing files). The redesign uses `object-fit: contain` everywhere so **the full drink is always visible** — never cropped.

To add photos to more shops, add a `heroImage` field to `shops.js`:

```js
heroImage: '/images/your-photo.jpg',
```

Or drop the file in `/public/images/` — the image map in `ShopCard.astro` and `[slug].astro` will pick it up automatically by shop ID.

---

## Adding photos

The image map in `ShopCard.astro` currently maps these shop IDs to photos:
- `afterglow` → `afterglow-matcha.jpg`
- `blanchards` → `blanchards-matcha.jpg`
- `qahwah` → `qahwah-matcha.jpg`
- `verve` → `verve-cherry-vanilla-matcha.jpg`
- `lamplighter` → `lamplighter-matcha.jpg`

To add a new shop photo, add it to `/public/images/` and add a line to `imageMap` in both `ShopCard.astro` and `shops/[slug].astro`.

---

## Design tokens (CSS custom properties)

All colors and fonts live in `global.css `:

```css
--paper:       #F5F0E8   /* aged paper background */
--paper-dark:  #EDE6D6   /* slightly darker paper */
--ink:         #1A1A18   /* near-black ink */
--ink-light:   #5A5650   /* softer body text */
--matcha:      #4A7A3A   /* matcha green accent */
--matcha-pale: #DCE8D5   /* light matcha tint */
--saffron:     #E8C040   /* saffron yellow pop */
--accent:      #C94F38   /* brick red accent */
--font-display: 'Bebas Neue'
--font-serif:   'Cormorant Garamond'
--font-sans:    'DM Sans'
```
