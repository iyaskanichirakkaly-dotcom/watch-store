// Builds the static HTML site: wraps src/pages/*.html in the shared head/foot
// and compiles Tailwind into assets/styles.css.  Run: node html/src/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";

const src = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(src, "..");
const head = fs.readFileSync(path.join(src, "head.txt"), "utf8");
const foot = fs.readFileSync(path.join(src, "foot.txt"), "utf8");

for (const file of fs.readdirSync(path.join(src, "pages"))) {
  const body = fs.readFileSync(path.join(src, "pages", file), "utf8");
  const meta = body.match(/<!-- title: (.+?) \| page: (\w+) -->\r?\n/);
  if (!meta) throw new Error(`${file}: missing title/page comment`);
  let pageHead = head.replace("__TITLE__", meta[1]).replace("__PAGE__", meta[2]);
  // Home: the header floats over the hero banner, so its placeholder must not take up space.
  if (meta[2] === "home") pageHead = pageHead.replace(`id="site-header" class="sticky top-0`, `id="site-header" class="site-header is-transparent fixed inset-x-0 top-0`);
  const html = pageHead + body.slice(meta[0].length) + foot;
  fs.writeFileSync(path.join(out, file), html);
  console.log("wrote", file);
}

const input = path.join(src, "input.css");
const result = await postcss([tailwind({ base: out, optimize: { minify: true } })]).process(fs.readFileSync(input, "utf8"), {
  from: input,
});
fs.writeFileSync(path.join(out, "assets", "styles.css"), result.css);
console.log("wrote assets/styles.css", Math.round(result.css.length / 1024) + " KB");
