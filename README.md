# RVA Matcha — Astro Site

## Local development
```bash
npm install
npm run dev        # → http://localhost:4321
```

## Build for production
```bash
npm run build      # outputs to /dist
npm run preview    # preview the build locally
```

## Deploy to Netlify (free)
1. Go to app.netlify.com/drop
2. Drag the `/dist` folder onto the page → live URL instantly
3. For a custom domain: Site Settings → Domain Management → Add custom domain

## Project structure
```
src/
  content/shops.js      ← ALL shop data lives here. Edit this to add/update shops.
  layouts/Base.astro    ← Shared nav, footer, SEO head
  components/
    ShopCard.astro      ← Tabbed review card (used on homepage)
    AdSlot.astro        ← AdSense slot (activate when approved)
  pages/
    index.astro                  → /           (homepage + map)
    shops/index.astro            → /shops      (all shops grid)
    shops/[slug].astro           → /shops/XXX  (individual shop pages)
    best-matcha-richmond.astro   → /best-matcha-richmond (SEO ranker)
    blog/index.astro             → /blog
    advertise.astro              → /advertise
    sitemap.xml.js               → /sitemap.xml (auto-generated)
  styles/global.css     ← Design tokens + shared styles
public/
  robots.txt
  favicon.svg
```

## Adding a new shop
Edit `src/content/shops.js` — add a new object to the `shops` array following
the existing pattern. The shop will automatically appear on:
- Homepage map + card list
- /shops index
- /best-matcha-richmond ranker
- Its own page at /shops/[slug]
- sitemap.xml

## Monetization checklist
- [ ] AdSense: uncomment script in Base.astro, replace publisher ID in AdSlot.astro
- [ ] Affiliates: replace amzn.to links in shops/[slug].astro with real affiliate URLs
- [ ] Sponsorships: update pricing on /advertise and point mailto to your real email
- [ ] Search Console: submit https://rvamatcha.com/sitemap.xml after deploying
