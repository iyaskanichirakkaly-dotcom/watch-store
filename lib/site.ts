export const SITE = {
  name: "Watch Store",
  fullName: "Watch Store",
  phoneDisplay: "+91 77366 70950",
  phoneHref: "tel:+917736670950",
  whatsappDisplay: "+91 77366 70950",
  // wa.me needs the full international number, digits only (country code, no "+").
  whatsappNumber: "917736670950",
  instagramHandle: "@iyaz_li_",
  instagramUrl: "https://instagram.com/iyaz_li_",
  email: "iyaskanichirakkal.y@gmail.com",
} as const;

export function formatPrice(value: number) {
  return "$" + value.toLocaleString("en-US");
}
