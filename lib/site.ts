export const SITE = {
  name: "Watch Store",
  fullName: "Watch Store",
  phoneDisplay: "+91 9961821977",
  phoneHref: "tel:+919961821977",
  whatsappDisplay: "776670950",
  // wa.me needs the full international number, digits only (country code, no "+").
  // "776670950" is only 9 digits; check it and add the country code (for example "91…").
  whatsappNumber: "776670950",
  instagramHandle: "@iyaz_li_",
  instagramUrl: "https://instagram.com/iyaz_li_",
  email: "iyaskanichirakkal.y@gmail.com",
} as const;

export function formatPrice(value: number) {
  return "$" + value.toLocaleString("en-US");
}
