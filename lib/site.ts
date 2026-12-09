// Contact details come from data/catalog.json, shared with the static html/ site.
import catalog from "@/data/catalog.json";

export const SITE = catalog.site;

export function formatPrice(value: number) {
  return SITE.currency + value.toLocaleString(SITE.locale);
}

export function priceLabel(price: number | null) {
  return typeof price === "number" ? formatPrice(price) : "Price on request";
}

export function whatsappUrl(text: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
