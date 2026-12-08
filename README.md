# CakeKavi

*Every Cake Tells a Sweet Story.* A demo online cake shop: browse cakes, pick a size, flavour and message, then send the whole order to the bakery on WhatsApp. Customers pay on delivery or by bank transfer.

Next.js (App Router) + Tailwind v4 + TypeScript, built as a static export and hosted on Cloudflare Workers static assets.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run deploy   # build, then upload ./out to Cloudflare
```

## What's in it

- **Home:** split-word hero ("CAKE" behind the cakes, "KAVI" in front). Four round cakes take turns: the old pair flies out of the top, the next rises from below, and the background crossfades. It autoplays, and you can swipe it or use the arrows. Motion is sampled curves played with the Web Animations API, and it turns off with reduced motion.
- **Shop:** 22 cakes with occasion filters, a same-day filter, sorting, and "Bestseller", "Same day" and "Sold out" labels.
- **Cake page:** sizes with servings and prices, sponge flavour, a free message on the cake, extras (candles, card, egg-free) and the notice needed.
- **Basket:** slide-in drawer, saved in the browser.
- **Checkout:** delivery fee by district, earliest date from each cake's notice, time slots, and cash on delivery or bank transfer. It writes the order out and opens WhatsApp with it.
- **Custom cakes:** a request form with a live preview of the WhatsApp message.
- **SEO:** Bakery and Product structured data and per-cake metadata.

## Content

- Cakes, prices, delivery zones and reviews are in `src/data/cakes.ts`. Shop details are in `src/data/shop.ts`.
- Photos are free Unsplash images, stored as WebP in `public/cakes` (4:5 product shots) and `public/hero` (round cut-outs).
- The shop and its cakes are fictional. Demo orders go to CodeMithuru's WhatsApp.

Designed and built by [CodeMithuru](https://wa.me/94769028006).
