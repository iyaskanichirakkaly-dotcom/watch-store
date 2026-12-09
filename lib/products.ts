// Products come from data/catalog.json, shared with the static html/ site.
// Edit prices, photos and text there; this file only adds types and helpers.
import catalog from "@/data/catalog.json";

export type Product = {
  id: string;
  own?: boolean;
  brand: string;
  name: string;
  category: string;
  /** Rupees, or null for "Price on request". */
  price: number | null;
  /** Path inside public/, e.g. "images/x.jpg", or null for a placeholder. */
  image: string | null;
  summary: string;
  description: string;
  variant: string;
  specs: [string, string][];
};

export const PRODUCTS: Product[] = catalog.products.map((p) => ({
  ...p,
  specs: p.specs.map(([label, value]) => [label, value] as [string, string]),
}));
export const CATEGORIES: string[] = catalog.categories;
export const FEATURED_IDS: string[] = catalog.featuredIds;

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function pickProducts(ids: string[]) {
  return ids.map(getProduct).filter((p): p is Product => Boolean(p));
}

export const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))];
export const fullName = (p: { brand: string; name: string }) => [p.brand, p.name].filter(Boolean).join(" ");
/** next/image wants an absolute path from public/. */
export const imageSrc = (image: string | null) => (image ? "/" + image : null);

/** Home page category cards (photos from public/images). */
export const CATEGORY_CARDS = [
  { category: "Automatic", blurb: "Self-winding mechanical movements", image: "/images/citizen-automatic.jpg", alt: "Citizen Automatic watch" },
  { category: "Chronograph", blurb: "Stopwatch dials and sub-registers", image: "/images/own-skeleton-chronograph-gold.jpg", alt: "Chronograph watch" },
  { category: "Dress", blurb: "Slim, classic and elegant", image: "/images/own-heritage-dress-gold.jpg", alt: "Dress watch" },
  { category: "Sports", blurb: "Bold, durable everyday watches", image: "/images/own-aviator-blue.jpg", alt: "Sports watch" },
];
