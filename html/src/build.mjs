// Builds the static HTML site.  Run from the project folder: node html/src/build.mjs
//  1. data/catalog.json (shared with the Next.js site) -> assets/catalog.js
//  2. src/pages/*.html wrapped in the shared head/foot -> *.html
//  3. images used by the site, copied from public/images (the one image folder) -> images/
//  4. Tailwind -> assets/styles.css
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";

const src = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(src, "..");
const head = fs.readFileSync(path.join(src, "head.txt"), "utf8");
const foot = fs.readFileSync(path.join(src, "foot.txt"), "utf8");
const root = path.resolve(out, "..");
const catalog = JSON.parse(fs.readFileSync(path.join(root, "data", "catalog.json"), "utf8"));

// 1. Catalog as plain script globals (file:// pages cannot fetch JSON).
fs.writeFileSync(
  path.join(out, "assets", "catalog.js"),
  "/* Generated from data/catalog.json by html/src/build.mjs. Edit that file, not this one. */\n" +
    `const SITE = ${JSON.stringify(catalog.site, null, 2)};\n` +
    `const CATEGORIES = ${JSON.stringify(catalog.categories)};\n` +
    `const FEATURED_IDS = ${JSON.stringify(catalog.featuredIds)};\n` +
    `const PRODUCTS = ${JSON.stringify(catalog.products, null, 2)};\n`,
);
console.log("wrote assets/catalog.js", catalog.products.length, "products");
const usedImages = new Set(catalog.products.map((p) => p.image).filter(Boolean));

for (const file of fs.readdirSync(path.join(src, "pages"))) {
  const body = fs.readFileSync(path.join(src, "pages", file), "utf8");
  const meta = body.match(/<!-- title: (.+?) \| page: (\w+) -->\r?\n/);
  if (!meta) throw new Error(`${file}: missing title/page comment`);
  let pageHead = head.replace("__TITLE__", meta[1]).replace("__PAGE__", meta[2]);
  // Home: the header floats over the hero banner, so its placeholder must not take up space.
  if (meta[2] === "home") pageHead = pageHead.replace(`id="site-header" class="sticky top-0`, `id="site-header" class="site-header is-transparent fixed inset-x-0 top-0`);
  const html = pageHead + body.slice(meta[0].length) + foot;
  for (const m of body.matchAll(/["(]images\/([^"')]+)/g)) usedImages.add("images/" + m[1]);
  fs.writeFileSync(path.join(out, file), html);
  console.log("wrote", file);
}

// 3. Copy the images the site uses from public/images.
fs.mkdirSync(path.join(out, "images"), { recursive: true });
for (const img of usedImages) {
  const from = path.join(root, "public", img);
  if (!fs.existsSync(from)) { console.warn("  missing image:", "public/" + img, "(shows a placeholder)"); continue; }
  fs.copyFileSync(from, path.join(out, img));
}
console.log("copied", usedImages.size, "images from public/images");

const input = path.join(src, "input.css");
const result = await postcss([tailwind({ base: out, optimize: { minify: true } })]).process(fs.readFileSync(input, "utf8"), {
  from: input,
});
fs.writeFileSync(path.join(out, "assets", "styles.css"), result.css);
console.log("wrote assets/styles.css", Math.round(result.css.length / 1024) + " KB");
