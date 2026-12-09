// Product photos live in /public/images. Drop your own files in with these names;
// any file that is missing shows a neutral placeholder until it is added.
export const IMAGES = {
  hero: "/images/hero_watch.jpg",
  catAutomatic: "/images/citizen-automatic.jpg",
  catChronograph: "/images/cat_chronograph.jpg",
  catMinimalist: "/images/cat_minimalist.jpg",
  nocturne: "/images/watch_nocturne.jpg",
  nocturneCaseback: "/images/watch_detail_caseback.jpg",
  aurelia: "/images/watch_aurelia.png",
  obsidian: "/images/watch_obsidian.jpg",
  monolith: "/images/watch_monolith.jpg",
  sovereign: "/images/watch_sovereign.jpg",
} as const;

export const CATEGORIES = ["Automatic", "Chronograph", "Minimalist"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  ref: string;
  name: string;
  spec: string;
  category: Category;
  price: number;
  image: string;
  gallery: { src: string; alt: string }[];
  description: string;
  sizes: string[];
  defaultSize: string;
  straps: string[];
  defaultStrap: string;
  specs: { label: string; value: string }[];
};

export const PRODUCTS: Product[] = [
  {
    id: "nocturne",
    ref: "REF. IY-014",
    name: "Nocturne Automatic",
    spec: "40mm Brushed Steel · Obsidian Dial",
    category: "Automatic",
    price: 2450,
    image: IMAGES.nocturne,
    gallery: [
      { src: IMAGES.nocturne, alt: "Nocturne Automatic dial, front view" },
      { src: IMAGES.nocturneCaseback, alt: "Exhibition sapphire caseback" },
      { src: IMAGES.hero, alt: "Editorial wrist profile" },
    ],
    description:
      "Crafted from 316L brushed stainless steel with an obsidian lacquered dial and anti-reflective sapphire crystal. Powered by the self-winding Calibre IY-9015 with a 72-hour reserve.",
    sizes: ["38mm", "40mm", "42mm"],
    defaultSize: "40mm",
    straps: ["Black Alligator", "Brushed Steel", "Obsidian Rubber"],
    defaultStrap: "Black Alligator",
    specs: [
      { label: "Movement", value: "Calibre IY-9015 Automatic" },
      { label: "Power Reserve", value: "72 Hours" },
      { label: "Crystal", value: "Domed Sapphire (AR)" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
    ],
  },
  {
    id: "aurelia",
    ref: "REF. IY-022",
    name: "Aurelia Integrated",
    spec: "39mm Integrated Steel · Silver Sunray",
    category: "Automatic",
    price: 2890,
    image: IMAGES.aurelia,
    gallery: [{ src: IMAGES.aurelia, alt: "Aurelia Integrated steel automatic watch" }],
    description:
      "An integrated-bracelet sports watch in brushed and polished steel, with a silver sunray dial that shifts with the light.",
    sizes: ["39mm"],
    defaultSize: "39mm",
    straps: ["Brushed Steel"],
    defaultStrap: "Brushed Steel",
    specs: [
      { label: "Movement", value: "Calibre IY-9015 Automatic" },
      { label: "Power Reserve", value: "72 Hours" },
      { label: "Crystal", value: "Flat Sapphire (AR)" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
    ],
  },
  {
    id: "obsidian",
    ref: "REF. IY-031",
    name: "Obsidian Ceramic",
    spec: "41mm Matte Ceramic · 200m Diver",
    category: "Automatic",
    price: 3250,
    image: IMAGES.obsidian,
    gallery: [{ src: IMAGES.obsidian, alt: "Obsidian Ceramic diver watch" }],
    description:
      "A matte black ceramic diver with a unidirectional bezel, screw-down crown and 200 metres of water resistance.",
    sizes: ["41mm"],
    defaultSize: "41mm",
    straps: ["FKM Rubber"],
    defaultStrap: "FKM Rubber",
    specs: [
      { label: "Movement", value: "Calibre IY-9015 Automatic" },
      { label: "Case", value: "Matte Ceramic" },
      { label: "Crystal", value: "Flat Sapphire (AR)" },
      { label: "Water Resistance", value: "200m / 20 ATM" },
    ],
  },
  {
    id: "monolith",
    ref: "REF. IY-008",
    name: "Monolith Panda",
    spec: "40mm Column-Wheel · Steel Link",
    category: "Chronograph",
    price: 3150,
    image: IMAGES.monolith,
    gallery: [{ src: IMAGES.monolith, alt: "Monolith Panda chronograph" }],
    description:
      "A column-wheel chronograph with a white panda dial, black sub-registers and a brushed steel link bracelet.",
    sizes: ["40mm"],
    defaultSize: "40mm",
    straps: ["Brushed Steel"],
    defaultStrap: "Brushed Steel",
    specs: [
      { label: "Movement", value: "Column-Wheel Chronograph" },
      { label: "Functions", value: "Hours, Minutes, Chronograph" },
      { label: "Crystal", value: "Domed Sapphire (AR)" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
    ],
  },
  {
    id: "sovereign",
    ref: "REF. IY-019",
    name: "Sovereign Thin",
    spec: "38mm Ultra-Thin · Anthracite Dial",
    category: "Minimalist",
    price: 1890,
    image: IMAGES.sovereign,
    gallery: [{ src: IMAGES.sovereign, alt: "Sovereign Thin anthracite dress watch" }],
    description:
      "An ultra-thin dress watch with an anthracite dial, slim baton hands and a black calfskin strap.",
    sizes: ["38mm"],
    defaultSize: "38mm",
    straps: ["Black Calfskin"],
    defaultStrap: "Black Calfskin",
    specs: [
      { label: "Profile", value: "Ultra-Thin" },
      { label: "Dial", value: "Anthracite" },
      { label: "Crystal", value: "Flat Sapphire (AR)" },
      { label: "Water Resistance", value: "30m / 3 ATM" },
    ],
  },
  {
    id: "lumiere",
    ref: "REF. IY-027",
    name: "Lumière Mesh",
    spec: "36mm Pure White · Milanese Mesh",
    category: "Minimalist",
    price: 1650,
    image: IMAGES.catMinimalist,
    gallery: [{ src: IMAGES.catMinimalist, alt: "Lumière Mesh minimalist watch" }],
    description:
      "A pure white minimalist dial on a fine steel Milanese mesh bracelet. Quiet, light and made for every day.",
    sizes: ["36mm"],
    defaultSize: "36mm",
    straps: ["Steel Mesh"],
    defaultStrap: "Steel Mesh",
    specs: [
      { label: "Dial", value: "Pure White" },
      { label: "Bracelet", value: "Milanese Steel Mesh" },
      { label: "Crystal", value: "Flat Sapphire (AR)" },
      { label: "Water Resistance", value: "30m / 3 ATM" },
    ],
  },
];

export const FEATURED_IDS = ["nocturne", "aurelia", "obsidian"];
export const BEST_SELLER_IDS = ["monolith", "sovereign", "nocturne", "aurelia"];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function pickProducts(ids: string[]) {
  return ids.map((id) => getProduct(id)).filter((p): p is Product => Boolean(p));
}

export function defaultVariant(p: Product) {
  return `${p.defaultSize} / ${p.defaultStrap}`;
}
