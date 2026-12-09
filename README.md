# watch-store

Watch Store website, in two versions that share the same products and photos:

- **`html/`**: static HTML site. Open `html/index.html` in a browser.
- **Next.js app** (root): `npm install`, then `npm run dev` and open http://localhost:3000.

## Changing products, prices or contact details

1. Edit **`data/catalog.json`**: watches (brand, name, price, photo, text), the phone and
   WhatsApp numbers, and which watches are featured. `"samplePrice": true` marks a
   placeholder price; delete it when you set the real one. `"price": null` shows "Price on request".
2. Put photos in **`public/images/`** and refer to them as `"images/<file>"`.
3. Run **`node html/src/build.mjs`** to update the HTML site (it copies the photos into
   `html/images/`). The Next.js site picks up changes by itself.

Page layouts live in `html/src/pages/` (HTML site) and `app/` (Next.js).
`ui/` holds the original Stitch design export, for reference.
